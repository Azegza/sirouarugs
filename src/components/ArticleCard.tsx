import { useSite } from '../site';
import type { Article, Lang } from '../types';

export function formatDate(date: string, lang: Lang) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString({ en: 'en-GB', fr: 'fr-FR', de: 'de-DE' }[lang], { dateStyle: 'long', timeZone: 'UTC' });
}

export default function ArticleCard({ article }: { article: Article }) {
  const { t, lang, url, tr } = useSite();
  return (
    <article className="card group relative overflow-hidden transition-shadow hover:shadow-lg">
      {article.image && <img src={article.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />}
      <div className="p-6">
        <p className="mb-2 text-sm text-muted">{article.sample ? t.example : formatDate(article.publishedAt, lang)}</p>
        <h3 className="mb-2 font-serif text-xl font-semibold leading-snug">
          <a className="after:absolute after:inset-0 group-hover:text-garance" href={url(`/blog/${article.slug}`)}>{tr(article.title)}</a>
        </h3>
        <p className="leading-relaxed text-body">{tr(article.excerpt)}</p>
      </div>
    </article>
  );
}
