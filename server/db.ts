import { DatabaseSync } from 'node:sqlite';
import { randomBytes } from 'node:crypto';
import type { Article, Enquiry, EnquiryStatus, Rug, Settings } from '../src/types';

const DEFAULT_SETTINGS: Settings = {
  brand: 'Siroua Rugs',
  storeName: '',
  about: { en: '' },
  address: '',
  whatsapp: '212666020024',
  phone: '',
  email: '',
  instagram: '',
  facebook: '',
  ratePerM2: { taznakht: null, zanafi: null, kilim: null },
  rateCurrency: 'MAD',
  notifyEmail: '',
};

export type RugInput = Omit<Rug, 'id' | 'updatedAt'>;
export type ArticleInput = Omit<Article, 'id' | 'updatedAt'>;
export type EnquiryInput = Omit<Enquiry, 'id' | 'status' | 'createdAt'>;

export type Db = ReturnType<typeof openDb>;

/**
 * Rugs and articles are stored as JSON documents next to the few columns that
 * are queried, so adding a field does not need a migration.
 */
export function openDb(file: string) {
  const sql = new DatabaseSync(file);
  sql.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS rugs (
      id INTEGER PRIMARY KEY, slug TEXT NOT NULL UNIQUE, published INTEGER NOT NULL,
      data TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY, slug TEXT NOT NULL UNIQUE, published INTEGER NOT NULL,
      data TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY, status TEXT NOT NULL DEFAULT 'new',
      data TEXT NOT NULL, created_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS whatsapp_clicks (
      id INTEGER PRIMARY KEY, path TEXT NOT NULL, created_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL);
  `);

  const now = () => new Date().toISOString();
  type Row = Record<string, any>;

  function collection<T extends { id: number; slug: string; published: boolean; updatedAt: string }>(table: 'rugs' | 'articles') {
    type Input = Omit<T, 'id' | 'updatedAt'>;
    const read = (row: Row) =>
      ({ ...JSON.parse(row.data), id: row.id, slug: row.slug, published: !!row.published, updatedAt: row.updated_at }) as T;
    return {
      all: () => (sql.prepare(`SELECT * FROM ${table} ORDER BY id DESC`).all() as Row[]).map(read),
      published: () => (sql.prepare(`SELECT * FROM ${table} WHERE published = 1 ORDER BY id DESC`).all() as Row[]).map(read),
      bySlug: (slug: string) => {
        const row = sql.prepare(`SELECT * FROM ${table} WHERE slug = ? AND published = 1`).get(slug) as Row | undefined;
        return row && read(row);
      },
      byId: (id: number) => {
        const row = sql.prepare(`SELECT * FROM ${table} WHERE id = ?`).get(id) as Row | undefined;
        return row && read(row);
      },
      slugTaken: (slug: string, exceptId = 0) => !!sql.prepare(`SELECT 1 FROM ${table} WHERE slug = ? AND id <> ?`).get(slug, exceptId),
      create: (input: Input) =>
        Number(
          sql.prepare(`INSERT INTO ${table} (slug, published, data, updated_at) VALUES (?, ?, ?, ?)`)
            .run(input.slug, input.published ? 1 : 0, JSON.stringify(input), now()).lastInsertRowid,
        ),
      update: (id: number, input: Input) =>
        sql.prepare(`UPDATE ${table} SET slug = ?, published = ?, data = ?, updated_at = ? WHERE id = ?`)
          .run(input.slug, input.published ? 1 : 0, JSON.stringify(input), now(), id).changes > 0,
      remove: (id: number) => sql.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id).changes > 0,
    };
  }

  const getKv = (key: string) => (sql.prepare('SELECT value FROM kv WHERE key = ?').get(key) as Row | undefined)?.value as string | undefined;
  const setKv = (key: string, value: string) =>
    sql.prepare('INSERT INTO kv (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value').run(key, value);

  return {
    rugs: collection<Rug>('rugs'),
    articles: collection<Article>('articles'),
    enquiries: {
      all: () =>
        (sql.prepare('SELECT * FROM enquiries ORDER BY id DESC').all() as Row[]).map(
          (row) => ({ ...JSON.parse(row.data), id: row.id, status: row.status, createdAt: row.created_at }) as Enquiry,
        ),
      create: (input: EnquiryInput): Enquiry => {
        const createdAt = now();
        const id = Number(sql.prepare('INSERT INTO enquiries (data, created_at) VALUES (?, ?)').run(JSON.stringify(input), createdAt).lastInsertRowid);
        return { ...input, id, status: 'new', createdAt };
      },
      setStatus: (id: number, status: EnquiryStatus) => sql.prepare('UPDATE enquiries SET status = ? WHERE id = ?').run(status, id).changes > 0,
      remove: (id: number) => sql.prepare('DELETE FROM enquiries WHERE id = ?').run(id).changes > 0,
    },
    whatsappClicks: {
      add: (path: string) => sql.prepare('INSERT INTO whatsapp_clicks (path, created_at) VALUES (?, ?)').run(path, now()),
      count: () => Number((sql.prepare('SELECT COUNT(*) AS n FROM whatsapp_clicks').get() as Row).n),
    },
    settings: {
      get: (): Settings => ({ ...DEFAULT_SETTINGS, ...JSON.parse(getKv('settings') ?? '{}') }),
      set: (settings: Settings) => setKv('settings', JSON.stringify(settings)),
    },
    /** Signs admin sessions. Created once and kept with the data. */
    secret: () => {
      let secret = getKv('session_secret');
      if (!secret) setKv('session_secret', (secret = randomBytes(32).toString('hex')));
      return secret;
    },
    close: () => sql.close(),
  };
}
