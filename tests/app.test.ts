import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, beforeEach, test } from 'node:test';
import sharp from 'sharp';
import { createApp } from '../server/app';
import { openDb, type Db } from '../server/db';
import { enquiryText } from '../server/mail';
import { render } from '../src/entry-server';
import type { Enquiry } from '../src/types';

let dir: string;
let db: Db;
let base: string;
let server: ReturnType<ReturnType<typeof createApp>['listen']>;
let sent: { enquiry: Enquiry; to: string }[] = [];
let mailFails = false;

function start() {
  const app = createApp({
    db, uploadsDir: dir, adminPassword: 'open sesame', siteUrl: 'https://rugs.example',
    sendEnquiry: async (enquiry, to) => {
      if (mailFails) throw new Error('mail is down');
      sent.push({ enquiry, to });
    },
    assets: (_req, _res, next) => next(),
    renderPage: async (data) => { const { head, html } = render(data); return `${head}<body>${html}`; },
    renderAdmin: async () => 'admin',
  });
  return new Promise<void>((resolve) => {
    server = app.listen(0, () => {
      base = `http://localhost:${(server.address() as AddressInfo).port}`;
      resolve();
    });
  });
}

beforeEach(async () => {
  server?.close();
  db?.close();
  if (dir) rmSync(dir, { recursive: true });
  dir = mkdtempSync(path.join(tmpdir(), 'rugs-'));
  db = openDb(path.join(dir, 'site.db'));
  sent = [];
  mailFails = false;
  await start();
});
after(() => { server.close(); db.close(); rmSync(dir, { recursive: true }); });

const send = (method: string, url: string, body?: unknown, cookie = '') =>
  fetch(base + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body === undefined ? undefined : JSON.stringify(body), redirect: 'manual' });
const page = async (url: string) => { const r = await fetch(base + url, { redirect: 'manual' }); return { status: r.status, text: await r.text(), headers: r.headers }; };
const login = async () => (await send('POST', '/api/admin/login', { password: 'open sesame' })).headers.get('set-cookie')!.split(';')[0];

const rug = (change = {}) => ({ title: { en: 'Red rug', fr: 'Tapis rouge' }, description: { en: 'Deep red.' }, material: { en: 'Wool' }, style: 'taznakht', availability: 'available', price: 900, currency: 'EUR', widthCm: 150, lengthCm: 200, weaver: '', images: ['/images/a.webp'], published: true, sample: false, ...change });
const addRug = async (cookie: string, change = {}) => { const r = await send('POST', '/api/admin/rugs', rug(change), cookie); return { status: r.status, ...(await r.json()) }; };
const visitor = { kind: 'general', name: 'Ana', email: 'ana@example.com', message: 'Hello' };

test('a rug added by the admin is a full page for search engines, in each translated language', async () => {
  assert.equal((await addRug(await login())).status, 201);
  const en = await page('/rugs/red-rug');
  assert.equal(en.status, 200);
  assert.match(en.text, /<title>Red rug \| Siroua Rugs<\/title>/);
  assert.match(en.text, /<h1[^>]*>Red rug<\/h1>/);
  assert.match(en.text, /rel="canonical" href="https:\/\/rugs\.example\/rugs\/red-rug"/);
  assert.match(en.text, /hreflang="fr"/);
  assert.doesNotMatch(en.text, /hreflang="de"/);
  assert.match(en.text, /"price":900,"priceCurrency":"EUR"/);
  assert.match((await page('/fr/rugs/red-rug')).text, /<h1[^>]*>Tapis rouge<\/h1>/);
  assert.match((await page('/de/rugs/red-rug')).text, /rel="canonical" href="https:\/\/rugs\.example\/rugs\/red-rug"/);
  assert.match((await page('/sitemap.xml')).text, /rugs\.example\/fr\/rugs\/red-rug/);
});

test('hidden rugs are not found and examples stay out of search engines', async () => {
  const cookie = await login();
  await addRug(cookie, { slug: 'hidden', published: false });
  await addRug(cookie, { slug: 'example', sample: true });
  assert.equal((await page('/rugs/hidden')).status, 404);
  assert.match((await page('/rugs/example')).text, /name="robots" content="noindex"/);
  assert.doesNotMatch((await page('/sitemap.xml')).text, /hidden|example<|rugs\/example/);
});

test('every fixed page answers in every language, and unknown pages are 404', async () => {
  for (const lang of ['', '/fr', '/de']) {
    for (const p of ['', '/rugs', '/custom', '/blog', '/about', '/contact', '/privacy']) {
      assert.equal((await page(lang + p || '/')).status, 200, lang + p);
    }
  }
  assert.equal((await page('/nothing')).status, 404);
  assert.equal((await page('/rugs/constructor')).status, 404);
});

test('redirects never leave the site', async () => {
  const response = await page('//evil.example/');
  assert.equal(new URL(response.headers.get('location')!, base).origin, base);
  assert.equal((await page('/rugs/?style=kilim')).headers.get('location'), '/rugs?style=kilim');
});

test('filters and search work together and ignore accents', async () => {
  const cookie = await login();
  await addRug(cookie, { title: { en: 'Small one', fr: 'Tapis crème' }, slug: 'small-one', style: 'kilim', widthCm: 60, lengthCm: 90 });
  await addRug(cookie);
  const has = async (query: string) => { const { text } = await page(`/rugs?${query}`); return [text.includes('/rugs/small-one'), text.includes('/rugs/red-rug')]; };
  assert.deepEqual(await has(''), [true, true]);
  assert.deepEqual(await has('style=kilim'), [true, false]);
  assert.deepEqual(await has('size=medium'), [false, true]);
  assert.deepEqual(await has('q=creme'), [true, false]);
  assert.deepEqual(await has('q=rouge&style=kilim'), [false, false]);
});

test('an enquiry about a rug is saved with its real title and emailed to the store', async () => {
  const cookie = await login();
  const { id } = await addRug(cookie);
  await send('PUT', '/api/admin/settings', { brand: 'Siroua Rugs', notifyEmail: 'store@example.com' }, cookie);
  assert.equal((await send('POST', '/api/enquiries', { ...visitor, kind: 'rug', rugId: id, rugTitle: 'fake' })).status, 201);
  const { enquiries } = await (await send('GET', '/api/admin/data', undefined, cookie)).json();
  assert.equal(enquiries[0].rugTitle, 'Red rug');
  assert.equal(enquiries[0].status, 'new');
  assert.equal(sent[0].to, 'store@example.com');
  assert.match(enquiryText(sent[0].enquiry), /Name: Ana\nEmail: ana@example\.com[\s\S]*Rug: Red rug[\s\S]*Hello/);
});

test('an enquiry is kept when email fails', async () => {
  const cookie = await login();
  await send('PUT', '/api/admin/settings', { brand: 'X', notifyEmail: 'store@example.com' }, cookie);
  mailFails = true;
  assert.equal((await send('POST', '/api/enquiries', visitor)).status, 201);
  assert.equal(db.enquiries.all().length, 1);
});

test('enquiries without contact details, with bad data or from bots are not saved', async () => {
  assert.equal((await send('POST', '/api/enquiries', { ...visitor, email: '' })).status, 400);
  assert.equal((await send('POST', '/api/enquiries', { ...visitor, email: 'nope' })).status, 400);
  assert.equal((await send('POST', '/api/enquiries', { ...visitor, kind: 'rug', rugId: 99 })).status, 400);
  assert.equal((await send('POST', '/api/enquiries', { ...visitor, website: 'spam' })).status, 201);
  assert.equal(db.enquiries.all().length, 0);
});

test('one visitor cannot flood the store', async () => {
  const codes = [];
  for (let i = 0; i < 9; i++) codes.push((await send('POST', '/api/enquiries', visitor)).status);
  assert.deepEqual(codes.slice(-2), [201, 429]);
});

test('the admin needs the password', async () => {
  assert.equal((await send('GET', '/api/admin/data')).status, 401);
  assert.equal((await send('POST', '/api/admin/rugs', rug())).status, 401);
  assert.equal((await send('GET', '/api/admin/data', undefined, `admin_session=${Date.now() + 1e9}.${'0'.repeat(64)}`)).status, 401);
  assert.equal((await send('POST', '/api/admin/login', { password: 'wrong' })).status, 401);
  assert.equal((await send('GET', '/api/admin/data', undefined, await login())).status, 200);
});

test('the enquiry address is never sent to visitors, and empty store details are not shown', async () => {
  const cookie = await login();
  await send('PUT', '/api/admin/settings', { brand: 'X', whatsapp: '', notifyEmail: 'private@example.com' }, cookie);
  const { text } = await page('/contact');
  assert.doesNotMatch(text, /private@example\.com|wa\.me/);
  assert.equal((await send('PUT', '/api/admin/settings', { brand: 'X', whatsapp: '+212 (6) 12-34-56-78' }, cookie)).status, 200);
  assert.match((await page('/contact')).text, /wa\.me\/212612345678/);
  assert.equal((await send('PUT', '/api/admin/settings', { brand: 'X', whatsapp: '0612345678' }, cookie)).status, 400);
  assert.equal((await send('PUT', '/api/admin/settings', { brand: 'X', instagram: 'javascript:alert(1)' }, cookie)).status, 400);
});

test('text from the admin cannot break out of the page', async () => {
  const cookie = await login();
  await addRug(cookie, { slug: 'x', title: { en: '</script><script>alert(1)</script>' }, description: { en: '[a](javascript:alert(1))' } });
  const { text } = await page('/rugs/x');
  assert.doesNotMatch(text, /<script>alert|href="javascript:/);
});

test('photos are resized and lose their hidden data', async () => {
  const cookie = await login();
  const photo = await sharp({ create: { width: 3000, height: 1000, channels: 3, background: 'red' } }).withExif({ IFD0: { Copyright: 'secret' } }).jpeg().toBuffer();
  const upload = (body: Buffer) => fetch(`${base}/api/admin/photos`, { method: 'POST', headers: { 'Content-Type': 'image/jpeg', cookie }, body: new Uint8Array(body) });
  const { url } = await (await upload(photo)).json();
  const meta = await sharp(Buffer.from(await (await fetch(base + url)).arrayBuffer())).metadata();
  assert.deepEqual([meta.width, meta.format, meta.exif], [1600, 'webp', undefined]);
  assert.equal((await upload(Buffer.from('not a photo'))).status, 400);
});

test('two rugs cannot share an address, and a rug needs a photo to be shown', async () => {
  const cookie = await login();
  const { id } = await addRug(cookie);
  assert.equal((await addRug(cookie)).status, 400);
  assert.equal((await addRug(cookie, { slug: 'no-photo', images: [] })).status, 400);
  assert.equal((await send('PUT', `/api/admin/rugs/${id}`, rug({ price: null }), cookie)).status, 200);
  assert.match((await page('/rugs/red-rug')).text, /Price on request/);
  assert.equal((await send('DELETE', `/api/admin/rugs/${id}`, undefined, cookie)).status, 200);
  assert.equal((await page('/rugs/red-rug')).status, 404);
});
