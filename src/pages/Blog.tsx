import { ArrowLeft } from 'lucide-react';
import { useSite } from '../site';
import ArticleCard, { formatDate } from '../components/ArticleCard';
import RichText from '../components/RichText';
import type { Article } from '../types';

export function Blog({ articles }: { articles: Article[] }) {
  const { t } = useSite();
  return (
    <div className="wrap max-w-5xl py-10 sm:py-14">
      <h1 className="page-title">{t.blog.title}</h1>
      <p className="mb-8 mt-3 text-lg text-body">{articles.length ? t.blog.intro : t.blog.empty}</p>
      <div className="grid gap-6 md:grid-cols-2">{articles.map((a) => <ArticleCard key={a.id} article={a} />)}</div>
    </div>
  );
}

export function ArticlePage({ article }: { article: Article }) {
  const { t, lang, url, tr } = useSite();
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <a href={url('/blog')} className="mb-6 inline-flex items-center gap-2 py-2 text-sm font-semibold text-body hover:text-garance"><ArrowLeft className="h-4 w-4" aria-hidden /> {t.blog.back}</a>
      {article.sample && <p className="mb-6 rounded-xl border border-[#E8CF9A] bg-[#FFF7E3] p-4 text-[#6B4A00]">{t.blog.exampleNote}</p>}
      <h1 className="page-title">{tr(article.title)}</h1>
      <time dateTime={article.publishedAt} className="mt-3 block text-muted">{formatDate(article.publishedAt, lang)}</time>
      {article.image && <img src={article.image} alt="" className="my-8 aspect-[16/9] w-full rounded-2xl object-cover" />}
      <div className="mt-8 text-lg"><RichText text={tr(article.body)} /></div>
      <aside className="mt-12 rounded-2xl bg-sand p-8">
        <p className="mb-4 font-serif text-2xl font-semibold">{t.blog.cta}</p>
        <div className="flex flex-col gap-3 sm:flex-row"><a className="btn" href={url('/rugs')}>{t.home.seeRugs}</a><a className="btn-quiet" href={url('/custom')}>{t.home.ownSize}</a></div>
      </aside>
    </article>
  );
}
