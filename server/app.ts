import path from 'node:path';
import { randomUUID } from 'node:crypto';
import express, { type NextFunction, type Request, type Response } from 'express';
import sharp from 'sharp';
import { ENQUIRY_STATUSES, type EnquiryStatus, type PageData } from '../src/types';
import type { Db } from './db';
import type { SendEnquiry } from './mail';
import { createAuth, rateLimiter } from './auth';
import { InvalidInput, asBody, parseArticle, parseEnquiry, parseRug, parseSettings } from './validate';
import { publicSettings, resolvePage, robotsTxt, sitemapXml, splitLang } from './pages';

export interface AppOptions {
  db: Db;
  uploadsDir: string;
  adminPassword: string;
  /** Public address of the site, e.g. https://example.com. Falls back to the address of the request. */
  siteUrl?: string;
  trustProxy?: boolean;
  sendEnquiry: SendEnquiry | null;
  /** Serves the built assets, or Vite's in development. */
  assets: express.RequestHandler;
  renderPage: (data: PageData) => Promise<string>;
  renderAdmin: () => Promise<string>;
}

export function createApp(options: AppOptions) {
  const { db } = options;
  const app = express();
  const auth = createAuth(options.adminPassword, db.secret());
  const allowEnquiry = rateLimiter(8, 10 * 60 * 1000);
  const allowClick = rateLimiter(30, 10 * 60 * 1000);
  const siteUrl = (req: Request) => options.siteUrl || `${req.protocol}://${req.get('host')}`;

  app.disable('x-powered-by');
  if (options.trustProxy) app.set('trust proxy', 1);
  app.use((_req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    next();
  });

  // --- Visitors ---
  app.post('/api/enquiries', express.json({ limit: '50kb' }), (req, res) => {
    const body = asBody(req.body);
    // Hidden field that only bots fill in. Answer normally so they do not adapt.
    if (body.website) return void res.status(201).json({ ok: true });
    if (!allowEnquiry(req.ip ?? '')) return void res.status(429).json({ error: 'Too many messages. Please try again later.' });
    const input = parseEnquiry(body);
    if (input.kind === 'rug') {
      const rug = input.rugId === null ? undefined : db.rugs.byId(input.rugId);
      if (!rug?.published) throw new InvalidInput('This rug is no longer listed.');
      input.rugTitle = rug.title.en;
    }
    const enquiry = db.enquiries.create(input);
    // The enquiry is already saved, so a mail failure must not fail the visitor's request.
    const to = db.settings.get().notifyEmail;
    if (options.sendEnquiry && to) {
      options.sendEnquiry(enquiry, to).catch((error) => console.error(`Could not email enquiry ${enquiry.id}:`, error));
    }
    res.status(201).json({ ok: true });
  });

  app.post('/api/whatsapp-click', express.json({ limit: '2kb' }), (req, res) => {
    const from = asBody(req.body).path;
    if (typeof from === 'string' && from.startsWith('/') && allowClick(req.ip ?? '')) db.whatsappClicks.add(from.slice(0, 200));
    res.status(204).end();
  });

  // --- Admin ---
  const admin = express.Router();
  admin.use(express.json({ limit: '500kb' }));
  admin.post('/login', auth.login);
  admin.post('/logout', auth.logout);
  admin.use(auth.requireAdmin);

  admin.get('/data', (_req, res) => {
    res.json({
      rugs: db.rugs.all(),
      articles: db.articles.all(),
      enquiries: db.enquiries.all(),
      settings: db.settings.get(),
      whatsappClicks: db.whatsappClicks.count(),
      emailReady: !!options.sendEnquiry,
    });
  });

  const notFound = (res: Response) => res.status(404).json({ error: 'Not found.' });
  const crud = (name: 'rugs' | 'articles') => {
    const save = (req: Request, id: number) => {
      const input = name === 'rugs' ? parseRug(req.body) : parseArticle(req.body);
      if (db[name].slugTaken(input.slug, id)) throw new InvalidInput(`The web address "${input.slug}" is already used. Choose another one.`);
      // `name` picks the parser and the table together, so the types always match.
      const table = db[name] as { create(i: unknown): number; update(id: number, i: unknown): boolean };
      return id ? (table.update(id, input) ? id : 0) : table.create(input);
    };
    admin.post(`/${name}`, (req, res) => void res.status(201).json({ id: save(req, 0) }));
    admin.put(`/${name}/:id(\\d+)`, (req, res) => void (save(req, Number(req.params.id)) ? res.json({ ok: true }) : notFound(res)));
    admin.delete(`/${name}/:id(\\d+)`, (req, res) => void (db[name].remove(Number(req.params.id)) ? res.json({ ok: true }) : notFound(res)));
  };
  crud('rugs');
  crud('articles');

  admin.put('/enquiries/:id(\\d+)', (req, res) => {
    const status = asBody(req.body).status as EnquiryStatus;
    if (!ENQUIRY_STATUSES.includes(status)) throw new InvalidInput('Unknown status.');
    if (db.enquiries.setStatus(Number(req.params.id), status)) res.json({ ok: true });
    else notFound(res);
  });
  admin.delete('/enquiries/:id(\\d+)', (req, res) => {
    if (db.enquiries.remove(Number(req.params.id))) res.json({ ok: true });
    else notFound(res);
  });
  admin.put('/settings', (req, res) => {
    db.settings.set(parseSettings(req.body));
    res.json({ ok: true });
  });

  admin.post('/photos', express.raw({ type: 'image/*', limit: '25mb' }), async (req, res, next) => {
    try {
      if (!Buffer.isBuffer(req.body)) throw new InvalidInput('Choose a photo.');
      const file = `${randomUUID()}.webp`;
      // Re-encoding also drops hidden data such as the place a phone photo was taken.
      await sharp(req.body)
        .rotate()
        .resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(options.uploadsDir, file))
        .catch(() => {
          throw new InvalidInput('This photo could not be read. Use a JPEG, PNG or WebP file.');
        });
      res.status(201).json({ url: `/uploads/${file}` });
    } catch (error) {
      next(error);
    }
  });
  admin.use((_req, res) => void notFound(res));
  app.use('/api/admin', admin);
  app.use('/api', (_req, res) => void notFound(res));

  // --- Files and pages ---
  app.use('/uploads', express.static(options.uploadsDir, { immutable: true, maxAge: '1y', index: false }), (_req, res) => void res.status(404).end());
  app.get('/robots.txt', (req, res) => void res.type('text/plain').send(robotsTxt(siteUrl(req))));
  app.get('/sitemap.xml', (req, res) => void res.type('application/xml').send(sitemapXml(db, siteUrl(req))));
  app.get(['/admin', '/admin/'], async (_req, res, next) => {
    try {
      res.set({ 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' }).type('html').send(await options.renderAdmin());
    } catch (error) {
      next(error);
    }
  });
  app.use(options.assets);

  app.get('*', async (req, res, next) => {
    try {
      // One address per page: no trailing slash, and English without a prefix.
      const clean = req.path.replace(/\/+$/, '').replace(/^[/\\]+/, '/') || '/';
      if (clean !== req.path) return void res.redirect(301, clean + req.originalUrl.slice(req.path.length));
      const { lang, path: pagePath } = splitLang(clean);
      const page = resolvePage(db, pagePath, req.query);
      const html = await options.renderPage({ lang, path: pagePath, siteUrl: siteUrl(req), settings: publicSettings(db), page });
      res.status(page.kind === 'not-found' ? 404 : 200).set({ 'Cache-Control': 'no-cache', 'Content-Language': lang }).type('html').send(html);
    } catch (error) {
      next(error);
    }
  });

  app.use((error: unknown, req: Request, res: Response, _next: NextFunction) => {
    const status = error instanceof InvalidInput ? 400 : Number((error as { status?: number })?.status) || 500;
    if (status >= 500) console.error(error);
    const message = error instanceof InvalidInput ? error.message : status === 413 ? 'This file is too large.' : 'Something went wrong. Please try again.';
    if (req.path.startsWith('/api')) res.status(status).json({ error: message });
    else res.status(status).type('text/plain').send(message);
  });

  return app;
}

