import { useSite } from '../site';
import WovenBand from './WovenBand';

export default function Hero() {
  const { t, url } = useSite();
  return (
    <section className="bg-sand lg:grid lg:min-h-[min(44rem,calc(100svh-5rem))] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.08fr)]">
      <div className="flex flex-col justify-center px-4 py-10 sm:px-6 lg:py-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-10">
        <h1 className="font-serif text-[clamp(2.7rem,5.3vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-balance">{t.home.title}</h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-body">{t.home.intro}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a className="btn" href={url('/rugs')}>{t.home.seeRugs}</a>
          <a className="btn-quiet" href={url('/custom')}>{t.home.ownSize}</a>
        </div>
      </div>
      <WovenBand direction="vertical" className="hidden lg:block" />
      <WovenBand direction="horizontal" className="lg:hidden" />
      <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-auto">
        <img src="/images/hero-weaving.webp" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-right" />
      </div>
    </section>
  );
}
