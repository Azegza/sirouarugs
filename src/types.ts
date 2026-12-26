export const LANGS = ['en', 'fr', 'de'] as const;
export type Lang = (typeof LANGS)[number];

/** English is always filled in; the other languages fall back to it. */
export type LocalText = { en: string } & Partial<Record<Lang, string>>;

export const STYLES = ['taznakht', 'zanafi', 'kilim', 'doormat', 'other'] as const;
export type Style = (typeof STYLES)[number];

export const AVAILABILITY = ['available', 'made_to_order', 'sold'] as const;
export type Availability = (typeof AVAILABILITY)[number];

export const CURRENCIES = ['MAD', 'EUR', 'USD'] as const;
export type Currency = (typeof CURRENCIES)[number];

export interface Rug {
  id: number;
  slug: string;
  style: Style;
  availability: Availability;
  published: boolean;
  /** Placeholder content: badged on the site and hidden from search engines. */
  sample: boolean;
  title: LocalText;
  description: LocalText;
  material: LocalText;
  /** null means "price on request" */
  price: number | null;
  currency: Currency;
  widthCm: number | null;
  lengthCm: number | null;
  weaver: string;
  images: string[];
  updatedAt: string;
}

export interface Article {
  id: number;
  slug: string;
  published: boolean;
  sample: boolean;
  title: LocalText;
  excerpt: LocalText;
  body: LocalText;
  image: string;
  publishedAt: string;
  updatedAt: string;
}

export const ENQUIRY_STATUSES = ['new', 'contacted', 'won', 'lost'] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];
export type EnquiryKind = 'rug' | 'custom' | 'general';

export interface Enquiry {
  id: number;
  kind: EnquiryKind;
  rugId: number | null;
  rugTitle: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  message: string;
  details: Record<string, string>;
  lang: Lang;
  status: EnquiryStatus;
  createdAt: string;
}

/** Store details that visitors can see. Empty values are simply not shown. */
export interface PublicSettings {
  brand: string;
  storeName: string;
  about: LocalText;
  address: string;
  whatsapp: string;
  phone: string;
  email: string;
  instagram: string;
  facebook: string;
  /** Used by the custom size calculator. null means no estimate is shown. */
  ratePerM2: { taznakht: number | null; zanafi: number | null; kilim: number | null };
  rateCurrency: Currency;
}

export interface Settings extends PublicSettings {
  /** Where new enquiries are emailed. Never sent to visitors. */
  notifyEmail: string;
}

export interface RugFilters {
  style: Style | '';
  size: '' | 'small' | 'medium' | 'large';
  q: string;
}

export type Page =
  | { kind: 'home'; rugs: Rug[]; articles: Article[] }
  | { kind: 'rugs'; rugs: Rug[]; filters: RugFilters }
  | { kind: 'rug'; rug: Rug; related: Rug[] }
  | { kind: 'custom' }
  | { kind: 'blog'; articles: Article[] }
  | { kind: 'article'; article: Article }
  | { kind: 'about' }
  | { kind: 'contact' }
  | { kind: 'privacy' }
  | { kind: 'not-found' };

export interface PageData {
  lang: Lang;
  /** Path without the language prefix, e.g. "/rugs". */
  path: string;
  siteUrl: string;
  settings: PublicSettings;
  page: Page;
}
