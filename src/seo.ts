import { TEXTS, localUrl, tr } from './i18n';
import { LANGS, type Lang, type LocalText, type PageData } from './types';

const escape = (value: string) => value.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function summary(value: string) {
  const text = value.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[#*]/g, '').replace(/\s+/g, ' ').trim();
  return text.length <= 158 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, '')}…`;
}

/** Everything search engines and social apps read about a page. */
export function renderHead({ lang, path, siteUrl, settings, page }: PageData) {
  const t = TEXTS[lang];
  const { brand } = settings;
  const absolute = (l: Lang, p = path) => siteUrl + localUrl(l, p);

  let title = '';
  let description = '';
  let image = '/images/hero-weaving.webp';
  let type = 'website';
  let translations: Lang[] = [...LANGS];
  let hidden = false;
  let schema: Record<string, unknown> | null = null;
  const translated = (text: LocalText) => LANGS.filter((l) => text[l]);

  switch (page.kind) {
    case 'home':
      ({ title, description } = t.home);
      schema = {
        '@type': 'Organization',
        name: settings.storeName || brand,
        url: absolute('en', '/'),
        ...(settings.email && { email: settings.email }),
        ...(settings.phone && { telephone: settings.phone }),
        ...(settings.address && { address: settings.address }),
        ...((settings.instagram || settings.facebook) && { sameAs: [settings.instagram, settings.facebook].filter(Boolean) }),
      };
      break;
    case 'rug': {
      const { rug } = page;
      title = tr(rug.title, lang);
      description = summary(tr(rug.description, lang)) || t.home.description;
      image = rug.images[0] ?? image;
      translations = translated(rug.title);
      hidden = rug.sample;
      schema = {
        '@type': 'Product',
        name: title,
        description,
        image: rug.images.map((src) => siteUrl + src),
        ...(rug.material.en && { material: tr(rug.material, lang) }),
        // Without a price there is no offer to describe.
        ...(rug.price !== null && {
          offers: {
            '@type': 'Offer',
            price: rug.price,
            priceCurrency: rug.currency,
            url: absolute(lang),
            availability: `https://schema.org/${{ available: 'InStock', made_to_order: 'MadeToOrder', sold: 'SoldOut' }[rug.availability]}`,
          },
        }),
      };
      break;
    }
    case 'article': {
      const { article } = page;
      title = tr(article.title, lang);
      description = summary(tr(article.excerpt, lang) || tr(article.body, lang));
      image = article.image || image;
      type = 'article';
      translations = translated(article.title);
      hidden = article.sample;
      schema = {
        '@type': 'BlogPosting',
        headline: title,
        description,
        image: siteUrl + image,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        author: { '@type': 'Organization', name: brand },
      };
      break;
    }
    case 'rugs':
      ({ title, description } = t.rugs);
      break;
    case 'custom':
      ({ title, description } = t.custom);
      break;
    case 'blog':
      ({ title, description } = t.blog);
      break;
    case 'about':
      ({ title, description } = t.about);
      break;
    case 'contact':
      ({ title, description } = t.contact);
      break;
    case 'privacy':
      ({ title, description } = t.privacy);
      break;
    case 'not-found':
      title = t.notFound.title;
      description = t.notFound.text;
      hidden = true;
  }

  // An untranslated page shows the English text, so the English address is the original.
  const canonical = absolute(translations.includes(lang) ? lang : 'en');
  const meta = (key: 'name' | 'property', name: string, content: string) => `<meta ${key}="${name}" content="${escape(content)}">`;
  const fullTitle = `${title} | ${brand}`;
  const tags = [`<title>${escape(fullTitle)}</title>`, meta('name', 'description', description)];
  if (hidden) tags.push(meta('name', 'robots', 'noindex'));
  else {
    tags.push(`<link rel="canonical" href="${escape(canonical)}">`);
    for (const l of translations) tags.push(`<link rel="alternate" hreflang="${l}" href="${escape(absolute(l))}">`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${escape(absolute('en'))}">`);
    if (schema) tags.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...schema }).replace(/</g, '\\u003c')}</script>`);
  }
  tags.push(
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:type', type),
    meta('property', 'og:url', canonical),
    meta('property', 'og:image', siteUrl + image),
    meta('property', 'og:site_name', brand),
    meta('name', 'twitter:card', 'summary_large_image'),
  );
  return tags.join('\n    ');
}
