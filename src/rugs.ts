import type { Lang, Rug, RugFilters } from './types';

const areaM2 = (rug: Rug) => (rug.widthCm && rug.lengthCm ? (rug.widthCm * rug.lengthCm) / 10_000 : null);

function sizeOf(rug: Rug): RugFilters['size'] {
  const area = areaM2(rug);
  if (area === null) return '';
  return area < 1.5 ? 'small' : area <= 4 ? 'medium' : 'large';
}

const plain = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Every word of the search must appear somewhere in the rug's texts, in any language. */
export function filterRugs(rugs: Rug[], { style, size, q }: RugFilters) {
  const words = plain(q).split(/\s+/).filter(Boolean);
  return rugs.filter((rug) => {
    if (style && rug.style !== style) return false;
    if (size && sizeOf(rug) !== size) return false;
    if (!words.length) return true;
    const haystack = plain([rug.style, rug.title, rug.description, rug.material].flatMap((t) => (typeof t === 'string' ? t : Object.values(t))).join(' '));
    return words.every((word) => haystack.includes(word));
  });
}

export function formatPrice(amount: number, currency: string, lang: Lang) {
  // Fixed locales, so the server and the browser always print the same text.
  const locale = { en: 'en-GB', fr: 'fr-FR', de: 'de-DE' }[lang];
  return new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: currency === 'USD' ? 'narrowSymbol' : 'symbol', maximumFractionDigits: 0 })
    .format(amount)
    .replace(/\s/g, '\u00a0');
}

export function formatSize(widthCm: number, lengthCm: number) {
  const feet = (cm: number) => {
    const inches = Math.round(cm / 2.54);
    return `${Math.floor(inches / 12)}'${inches % 12}"`;
  };
  return { metric: `${widthCm} × ${lengthCm} cm`, imperial: `${feet(widthCm)} × ${feet(lengthCm)}` };
}
