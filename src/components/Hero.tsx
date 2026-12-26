import { useState } from 'react';
import { useSite } from '../site';
import LoomCanvas, { type Dye } from './LoomCanvas';

const DYES: [Dye, string][] = [['red', '#A32E1C'], ['blue', '#1F4560'], ['yellow', '#E0A526'], ['natural', '#F4E9D3']];

export default function Hero() {
  const { t, lang, url } = useSite();
  const [dye, setDye] = useState<Dye>('red');
  const colour = t.home.dyes[dye];
  return (
    <section className="overflow-hidden bg-[#E9AE2F]">
      <div className="wrap pt-10 sm:pt-14">
        <h1 className="max-w-[16ch] font-serif text-[clamp(2.6rem,8.2vw,7rem)] font-bold leading-[0.98] tracking-[-0.025em]">{t.home.title}</h1>
        <div className="mt-7 grid gap-8 lg:mt-9 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="max-w-xl text-lg leading-relaxed">{t.home.intro}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a className="btn bg-charcoal hover:bg-black" href={url('/rugs')}>{t.home.seeRugs}</a>
              <a className="btn-quiet border-charcoal bg-transparent hover:bg-white/30" href={url('/custom')}>{t.home.ownSize}</a>
            </div>
          </div>
          <div role="group" aria-label={t.home.pickColour}>
            <p className="font-semibold">{t.home.pickColour}</p>
            <div className="mt-2.5 flex gap-3">
              {DYES.map(([key, value]) => (
                <button key={key} type="button" onClick={() => setDye(key)} aria-pressed={dye === key} aria-label={t.home.dyes[key]} title={t.home.dyes[key]} style={{ backgroundColor: value }}
                  className={`h-12 w-12 rounded-full border-2 border-charcoal ${dye === key ? 'ring-2 ring-charcoal ring-offset-4 ring-offset-[#E9AE2F]' : ''}`} />
              ))}
            </div>
            <a className="mt-3 inline-block py-2 font-semibold underline underline-offset-4" href={url(`/custom?colours=${encodeURIComponent(colour)}`)}>{t.home.askColour} {lang === 'de' ? colour : colour.toLowerCase()}</a>
          </div>
        </div>
      </div>
      <LoomCanvas dye={dye} className="mt-2 block h-72 w-full sm:h-96 lg:h-[26rem]" />
    </section>
  );
}
