import {
  AVAILABILITY, CURRENCIES, LANGS, STYLES,
  type LocalText, type Settings,
} from '../src/types';
import type { ArticleInput, EnquiryInput, RugInput } from './db';

export class InvalidInput extends Error {}

type Body = Record<string, unknown>;
export const asBody = (value: unknown): Body => (value && typeof value === 'object' && !Array.isArray(value) ? (value as Body) : {});

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

function required(value: unknown, max: number, label: string) {
  const result = text(value, max);
  if (!result) throw new InvalidInput(`${label} is required.`);
  return result;
}

function localText(value: unknown, max: number, requiredLabel?: string): LocalText {
  const body = asBody(value);
  const result: LocalText = { en: text(body.en, max) };
  if (requiredLabel && !result.en) throw new InvalidInput(`${requiredLabel} in English is required.`);
  for (const lang of LANGS) {
    const translated = text(body[lang], max);
    if (translated) result[lang] = translated;
  }
  return result;
}

const oneOf = <T extends string>(value: unknown, options: readonly T[], fallback: T) =>
  options.includes(value as T) ? (value as T) : fallback;

function positive(value: unknown, label: string): number | null {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0 || number > 10_000_000) throw new InvalidInput(`${label} must be a positive number.`);
  return number;
}

/** Only photos hosted by this site are accepted. */
const image = (value: unknown) => (typeof value === 'string' && /^\/(uploads|images)\/[\w-]+\.webp$/.test(value) ? value : '');

/** Only http(s) links, so a javascript: link can never reach the public site. */
function link(value: unknown, label: string) {
  const url = text(value, 300);
  if (url && !/^https?:\/\/\S+$/.test(url)) throw new InvalidInput(`${label} must start with https://`);
  return url;
}

function email(value: unknown, label: string) {
  const address = text(value, 200);
  if (address && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(address)) throw new InvalidInput(`${label} is not a valid email address.`);
  return address;
}

export const slugify = (value: string) =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);

function slug(body: Body, title: string) {
  const result = slugify(text(body.slug, 100) || title);
  if (!result) throw new InvalidInput('The web address needs at least one letter or number.');
  return result;
}

export function parseRug(value: unknown): RugInput {
  const body = asBody(value);
  const title = localText(body.title, 140, 'A title');
  const images = (Array.isArray(body.images) ? body.images : []).map(image).filter(Boolean).slice(0, 12);
  const published = body.published === true;
  if (published && !images.length) throw new InvalidInput('Add at least one photo before publishing.');
  return {
    slug: slug(body, title.en),
    style: oneOf(body.style, STYLES, 'other'),
    availability: oneOf(body.availability, AVAILABILITY, 'available'),
    published,
    sample: body.sample === true,
    title,
    description: localText(body.description, 5000),
    material: localText(body.material, 200),
    price: positive(body.price, 'The price'),
    currency: oneOf(body.currency, CURRENCIES, 'MAD'),
    widthCm: positive(body.widthCm, 'The width'),
    lengthCm: positive(body.lengthCm, 'The length'),
    weaver: text(body.weaver, 120),
    images,
  };
}

export function parseArticle(value: unknown): ArticleInput {
  const body = asBody(value);
  const title = localText(body.title, 140, 'A title');
  const date = text(body.publishedAt, 10);
  return {
    slug: slug(body, title.en),
    published: body.published === true,
    sample: body.sample === true,
    title,
    excerpt: localText(body.excerpt, 300),
    body: localText(body.body, 40000, 'The article text'),
    image: image(body.image),
    publishedAt: /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date)) ? date : new Date().toISOString().slice(0, 10),
  };
}

export function parseSettings(value: unknown): Settings {
  const body = asBody(value);
  const rates = asBody(body.ratePerM2);
  const whatsapp = text(body.whatsapp, 40).replace(/[\s().+-]/g, '').replace(/^00/, '');
  if (whatsapp && !/^[1-9]\d{7,14}$/.test(whatsapp)) {
    throw new InvalidInput('Write the WhatsApp number with its country code, for example +212 6 12 34 56 78.');
  }
  return {
    brand: required(body.brand, 80, 'The site name'),
    storeName: text(body.storeName, 120),
    about: localText(body.about, 5000),
    address: text(body.address, 300),
    whatsapp,
    phone: text(body.phone, 40),
    email: email(body.email, 'The public email'),
    instagram: link(body.instagram, 'The Instagram link'),
    facebook: link(body.facebook, 'The Facebook link'),
    ratePerM2: {
      taznakht: positive(rates.taznakht, 'The Taznakht rate'),
      zanafi: positive(rates.zanafi, 'The Zanafi rate'),
      kilim: positive(rates.kilim, 'The kilim rate'),
    },
    rateCurrency: oneOf(body.rateCurrency, CURRENCIES, 'MAD'),
    notifyEmail: email(body.notifyEmail, 'The enquiry email'),
  };
}

/** `rugTitle` is filled in by the caller from the database, never from the visitor. */
export function parseEnquiry(value: unknown): EnquiryInput {
  const body = asBody(value);
  const kind = oneOf(body.kind, ['rug', 'custom', 'general'] as const, 'general');
  const contact = { email: email(body.email, 'The email'), phone: text(body.phone, 40) };
  if (!contact.email && !contact.phone) throw new InvalidInput('An email address or phone number is required.');
  const details: Record<string, string> = {};
  if (kind === 'custom') {
    const input = asBody(body.details);
    for (const key of ['style', 'size', 'colours', 'estimate']) {
      const entry = text(input[key], 200);
      if (entry) details[key] = entry;
    }
  }
  const message = text(body.message, 4000);
  if (kind === 'general' && !message) throw new InvalidInput('A message is required.');
  return {
    kind,
    rugId: kind === 'rug' && Number.isInteger(body.rugId) ? (body.rugId as number) : null,
    rugTitle: '',
    name: required(body.name, 120, 'Your name'),
    ...contact,
    country: text(body.country, 80),
    message,
    details,
    lang: oneOf(body.lang, LANGS, 'en'),
  };
}
