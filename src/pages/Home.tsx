import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useSite } from '../site';
import { STYLE_NAMES } from '../i18n';
import Hero from '../components/Hero';
import RugCard from '../components/RugCard';
import ArticleCard from '../components/ArticleCard';
import type { Article, Rug } from '../types';

const SYMBOLS: Record<string, React.ReactNode> = {
  diamond: <><path d="M50 10 90 50 50 90 10 50Z" /><path d="M50 30 70 50 50 70 30 50Z" fill="currentColor" fillOpacity=".12" /><circle cx="50" cy="50" r="5" fill="currentColor" /></>,
  zigzag: <path d="M10 30 30 10 50 30 70 10 90 30M10 60 30 40 50 60 70 40 90 60M10 90 30 70 50 90 70 70 90 90" />,
  tree: <path d="M50 90V10M50 70 80 50M50 50 80 30M50 30 70 10M50 70 20 50M50 50 20 30M50 30 30 10" />,
  comb: <><rect x="15" y="15" width="70" height="30" rx="5" fill="currentColor" fillOpacity=".08" /><path d="M25 45V85M35 45V85M45 45V85M55 45V85M65 45V85M75 45V85" /></>,
};
const STYLE_PHOTOS = { taznakht: 'sample-taznakht', zanafi: 'sample-zanafi', kilim: 'weaving' } as const;

export default function Home({ rugs, articles }: { rugs: Rug[]; articles: Article[] }) {
  const { t, url, lang } = useSite();
  const [tab, setTab] = useState<'styles' | 'symbols' | 'making'>('styles');
  return (
    <>
      <Hero />

      <section className="wrap py-14 sm:py-20">
        <h2 className="page-title">{t.home.latest}</h2>
        {rugs.length ? (
          <>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{rugs.map((rug) => <RugCard key={rug.id} rug={rug} />)}</div>
            <a className="link mt-8 inline-flex items-center gap-2 py-2" href={url('/rugs')}>{t.home.all} <ArrowRight className="h-4 w-4" aria-hidden /></a>
          </>
        ) : (
          <div className="card mt-6 p-8 text-center"><p className="mb-5 text-body">{t.home.empty}</p><a className="btn" href={url('/custom')}>{t.rugs.askCustom}</a></div>
        )}
      </section>

      <section className="border-y border-line bg-cream py-14">
        <ol className="wrap grid gap-8 md:grid-cols-3">
          {t.home.steps.map(([title, text], i) => (
            <li key={title}>
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-garance/10 font-serif text-lg font-bold text-garance">{i + 1}</span>
              <h2 className="mb-1 font-serif text-xl font-semibold">{title}</h2>
              <p className="leading-relaxed text-body">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap py-14 sm:py-20">
        <h2 className="page-title">{t.home.traditionTitle}</h2>
        <p className="mt-2 text-body">{t.home.traditionIntro}</p>
        <div className="my-8 flex flex-wrap gap-2">
          {(['styles', 'symbols', 'making'] as const).map((key) => (
            <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)} className={`min-h-11 rounded-xl border px-5 text-sm font-semibold ${tab === key ? 'border-garance bg-garance text-white' : 'border-line bg-white text-body hover:border-garance'}`}>
              {t.home.tabs[key]}
            </button>
          ))}
        </div>
        {tab === 'styles' && (
          <div className="grid gap-6 md:grid-cols-3">
            {(['taznakht', 'zanafi', 'kilim'] as const).map((style) => (
              <a key={style} href={url(`/rugs?style=${style}`)} className="group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl p-6 text-white">
                <img src={`/images/${STYLE_PHOTOS[style]}.webp`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent" />
                <span className="relative font-serif text-2xl font-semibold">{STYLE_NAMES[lang][style]}</span>
                <span className="relative mt-1 leading-relaxed">{t.styles[style]}</span>
              </a>
            ))}
          </div>
        )}
        {tab === 'symbols' && (
          <>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.symbols.map(([key, name, meaning]) => (
                <li key={key} className="card p-6">
                  <svg viewBox="0 0 100 100" className="mb-4 h-16 w-16 text-garance" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{SYMBOLS[key]}</svg>
                  <h3 className="mb-1 font-serif text-lg font-semibold">{name}</h3>
                  <p className="text-body">{meaning}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">{t.home.symbolsNote}</p>
          </>
        )}
        {tab === 'making' && (
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {t.making.map(([name, text], i) => (
              <li key={name} className="card p-6"><h3 className="mb-1 font-serif text-lg font-semibold">{i + 1}. {name}</h3><p className="text-body">{text}</p></li>
            ))}
          </ol>
        )}
      </section>

      {articles.length > 0 && (
        <section className="border-t border-line bg-cream py-14 sm:py-20">
          <div className="wrap">
            <h2 className="page-title mb-8">{t.home.fromBlog}</h2>
            <div className="grid gap-6 md:grid-cols-2">{articles.map((a) => <ArticleCard key={a.id} article={a} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
