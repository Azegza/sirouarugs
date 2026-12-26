import { useSite } from '../site';
import { AVAILABILITY_NAMES, STYLE_NAMES } from '../i18n';
import { formatPrice, formatSize } from '../rugs';
import type { Rug } from '../types';

export default function RugCard({ rug }: { rug: Rug }) {
  const { t, lang, url, tr } = useSite();
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden bg-sand">
        {rug.images[0] && <img src={rug.images[0]} alt={tr(rug.title)} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103" />}
      </div>
      {(rug.sample || rug.availability !== 'available') && (
        <span className="absolute left-3 top-3 rounded-full bg-charcoal px-3 py-1 text-xs font-semibold text-white">
          {rug.sample ? t.example : AVAILABILITY_NAMES[lang][rug.availability]}
        </span>
      )}
      <div className="flex flex-grow flex-col p-5">
        <p className="mb-1 flex justify-between gap-2 text-sm text-muted">
          <span>{STYLE_NAMES[lang][rug.style]}</span>
          {rug.widthCm && rug.lengthCm && <span>{formatSize(rug.widthCm, rug.lengthCm).metric}</span>}
        </p>
        <h3 className="mb-3 font-serif text-lg font-semibold leading-snug">
          <a href={url(`/rugs/${rug.slug}`)} className="after:absolute after:inset-0 group-hover:text-garance">{tr(rug.title)}</a>
        </h3>
        <p className="mt-auto font-semibold text-garance">{rug.price === null ? t.priceOnRequest : formatPrice(rug.price, rug.currency, lang)}</p>
      </div>
    </article>
  );
}
