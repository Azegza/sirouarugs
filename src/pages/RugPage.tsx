import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useSite } from '../site';
import { AVAILABILITY_NAMES, STYLE_NAMES } from '../i18n';
import { formatPrice, formatSize } from '../rugs';
import EnquiryForm from '../components/EnquiryForm';
import RichText from '../components/RichText';
import RugCard from '../components/RugCard';
import WhatsAppLink from '../components/WhatsAppLink';
import type { Rug } from '../types';

export default function RugPage({ rug, related }: { rug: Rug; related: Rug[] }) {
  const { t, lang, url, tr, siteUrl } = useSite();
  const [photo, setPhoto] = useState(0);
  const title = tr(rug.title);
  const size = rug.widthCm && rug.lengthCm ? formatSize(rug.widthCm, rug.lengthCm) : null;
  const facts = [
    [t.rug.style, STYLE_NAMES[lang][rug.style]],
    [t.rug.size, size && `${size.metric} (${size.imperial})`],
    [t.rug.material, tr(rug.material)],
    [t.rug.weaver, rug.weaver],
  ].filter(([, value]) => value);

  return (
    <div className="wrap py-8 sm:py-12">
      <a href={url('/rugs')} className="mb-6 inline-flex items-center gap-2 py-2 text-sm font-semibold text-body hover:text-garance"><ArrowLeft className="h-4 w-4" aria-hidden /> {t.nav.rugs}</a>
      {rug.sample && <p className="mb-6 rounded-xl border border-[#E8CF9A] bg-[#FFF7E3] p-4 text-[#6B4A00]">{t.rug.exampleNote}</p>}
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <img src={rug.images[photo]} alt={title} className="max-h-[80vh] w-full rounded-2xl bg-sand object-contain" />
          {rug.images.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto p-1">
              {rug.images.map((src, i) => (
                <button key={src} type="button" onClick={() => setPhoto(i)} aria-label={`${t.rug.photo} ${i + 1}`} aria-pressed={i === photo} className={`h-20 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${i === photo ? 'border-garance' : 'border-transparent'}`}>
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
          <div className="mt-8 max-w-2xl"><RichText text={tr(rug.description)} /></div>
        </div>
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="mb-2 text-sm font-semibold text-muted">{AVAILABILITY_NAMES[lang][rug.availability]}</p>
            <h1 className="page-title">{title}</h1>
            <p className="mt-3 text-2xl font-semibold text-garance">{rug.price === null ? t.priceOnRequest : formatPrice(rug.price, rug.currency, lang)}</p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map(([label, value]) => <div key={label} className="grid grid-cols-3 gap-3 py-3"><dt className="text-muted">{label}</dt><dd className="col-span-2">{value}</dd></div>)}
          </dl>
          {rug.availability === 'sold' && <p className="text-body">{t.rug.soldNote}</p>}
          <section className="card p-6" aria-labelledby="ask">
            <h2 id="ask" className="mb-1 font-serif text-xl font-semibold">{t.ask}</h2>
            <p className="mb-5 text-sm leading-relaxed text-body">{t.rug.buying}</p>
            <WhatsAppLink className="btn-whatsapp mb-5 w-full" message={`${t.whatsappRug} ${title}\n${siteUrl}${url(`/rugs/${rug.slug}`)}`} />
            <EnquiryForm kind="rug" rugId={rug.id} defaultMessage={rug.availability === 'sold' ? '' : t.form.messageRug} />
          </section>
          <p className="text-body">{t.rug.otherSize} <a className="link" href={url(`/custom${['taznakht', 'zanafi', 'kilim'].includes(rug.style) ? `#${rug.style}` : ''}`)}>{t.rug.otherSizeLink}</a></p>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="mb-6 font-serif text-2xl font-semibold">{t.rug.related}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <RugCard key={r.id} rug={r} />)}</div>
        </section>
      )}
    </div>
  );
}
