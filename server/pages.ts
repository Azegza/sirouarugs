import { LANGS, STYLES, type Lang, type LocalText, type Page, type PublicSettings, type RugFilters, type Style } from '../src/types';
import { localUrl } from '../src/i18n';
import { filterRugs } from '../src/rugs';
import type { Db } from './db';

export function splitLang(url: string): { lang: Lang; path: string } {
  const match = url.match(/^\/(fr|de)(\/.*)?$/);
  return match ? { lang: match[1] as Lang, path: match[2] || '/' } : { lang: 'en', path: url };
}

export function publicSettings(db: Db): PublicSettings {
  const { notifyEmail: _private, ...settings } = db.settings.get();
  return settings;
}

const STATIC_PAGES = { '/custom': 'custom', '/about': 'about', '/contact': 'contact', '/privacy': 'privacy' } as const;

export function resolvePage(db: Db, path: string, query: Record<string, unknown>): Page {
  if (path === '/') return { kind: 'home', rugs: db.rugs.published().slice(0, 6), articles: byDate(db).slice(0, 2) };
  if (Object.hasOwn(STATIC_PAGES, path)) return { kind: STATIC_PAGES[path as keyof typeof STATIC_PAGES] };

  if (path === '/rugs') {
    const pick = (key: string) => (typeof query[key] === 'string' ? (query[key] as string).slice(0, 100) : '');
    const filters: RugFilters = {
      style: STYLES.includes(pick('style') as Style) ? (pick('style') as Style) : '',
      size: ['small', 'medium', 'large'].includes(pick('size')) ? (pick('size') as RugFilters['size']) : '',
      q: pick('q'),
    };
    return { kind: 'rugs', rugs: filterRugs(db.rugs.published(), filters), filters };
  }
  if (path === '/blog') return { kind: 'blog', articles: byDate(db) };

  const [, section, slug, extra] = path.split('/');
  if (slug && extra === undefined) {
    if (section === 'rugs') {
      const rug = db.rugs.bySlug(slug);
      if (rug) {
        const others = db.rugs.published().filter((r) => r.id !== rug.id && r.availability !== 'sold');
        others.sort((a, b) => Number(b.style === rug.style) - Number(a.style === rug.style));
        return { kind: 'rug', rug, related: others.slice(0, 3) };
      }
    }
    if (section === 'blog') {
      const article = db.articles.bySlug(slug);
      if (article) return { kind: 'article', article };
    }
  }
  return { kind: 'not-found' };
}

const byDate = (db: Db) => db.articles.published().sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const robotsTxt = (siteUrl: string) => `User-agent: *\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

const xml = (value: string) => value.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function sitemapXml(db: Db, siteUrl: string) {
  const all = [...LANGS];
  const translated = (title: LocalText) => all.filter((lang) => title[lang]);
  const pages: { path: string; langs: Lang[]; lastmod?: string }[] = [
    ...['/', '/rugs', '/custom', '/blog', '/about', '/contact'].map((path) => ({ path, langs: all })),
    ...db.rugs.published().filter((r) => !r.sample).map((r) => ({ path: `/rugs/${r.slug}`, langs: translated(r.title), lastmod: r.updatedAt })),
    ...db.articles.published().filter((a) => !a.sample).map((a) => ({ path: `/blog/${a.slug}`, langs: translated(a.title), lastmod: a.updatedAt })),
  ];
  const urls = pages.flatMap(({ path, langs, lastmod }) =>
    langs.map((lang) => {
      const alternates = langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${xml(siteUrl + localUrl(l, path))}"/>`).join('');
      return `<url><loc>${xml(siteUrl + localUrl(lang, path))}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}${alternates}</url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}
