import 'dotenv/config';
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { PageData } from './src/types';
import { createApp, type AppOptions } from './server/app';
import { openDb } from './server/db';
import { createMailer } from './server/mail';

type Render = (data: PageData) => { html: string; head: string };

const production = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT) || 3000;
const dataDir = path.resolve(process.env.DATA_DIR || 'data');
const uploadsDir = path.join(dataDir, 'uploads');
mkdirSync(uploadsDir, { recursive: true });

/** Puts a rendered page into index.html. Functions are used so "$" in content is kept as is. */
function fill(template: string, data: PageData, render: Render) {
  const { html, head } = render(data);
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return template
    .replace('<html lang="en">', () => `<html lang="${data.lang}">`)
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => html)
    .replace('<!--data-->', () => `<script type="application/json" id="page-data">${json}</script>`);
}

async function frontend(): Promise<Pick<AppOptions, 'assets' | 'renderPage' | 'renderAdmin'>> {
  if (production) {
    const client = path.resolve('dist/client');
    const page = readFileSync(path.join(client, 'index.html'), 'utf8');
    const admin = readFileSync(path.join(client, 'admin.html'), 'utf8');
    const { render } = (await import(path.resolve('dist/server/entry-server.js'))) as { render: Render };
    const assets = express.Router();
    assets.use('/assets', express.static(path.join(client, 'assets'), { immutable: true, maxAge: '1y', index: false }));
    // The unfilled templates must not be reachable as pages of their own.
    assets.get(['/index.html', '/admin.html'], (req, res) => res.redirect(301, req.path === '/admin.html' ? '/admin' : '/'));
    assets.use(express.static(client, { maxAge: '1d', index: false, redirect: false }));
    return { assets, renderPage: async (data) => fill(page, data, render), renderAdmin: async () => admin };
  }
  const { createServer } = await import('vite');
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  const template = (file: string, url: string) => vite.transformIndexHtml(url, readFileSync(file, 'utf8'));
  return {
    assets: vite.middlewares,
    renderPage: async (data) => {
      const { render } = (await vite.ssrLoadModule('/src/entry-server.tsx')) as { render: Render };
      return fill(await template('index.html', '/'), data, render);
    },
    renderAdmin: () => template('admin.html', '/admin'),
  };
}

const adminPassword = process.env.ADMIN_PASSWORD ?? '';
if (!adminPassword) console.warn('ADMIN_PASSWORD is not set, so nobody can sign in to /admin.');
const sendEnquiry = createMailer(process.env.SMTP_URL, process.env.MAIL_FROM);
if (!sendEnquiry) console.warn('SMTP_URL and MAIL_FROM are not set, so enquiries are saved on /admin but not emailed.');

const app = createApp({
  db: openDb(path.join(dataDir, 'site.db')),
  uploadsDir,
  adminPassword,
  siteUrl: process.env.SITE_URL?.replace(/\/+$/, ''),
  trustProxy: process.env.TRUST_PROXY === '1',
  sendEnquiry,
  ...(await frontend()),
});

app.listen(port, () => console.log(`Site: http://localhost:${port}  Admin: http://localhost:${port}/admin`));
