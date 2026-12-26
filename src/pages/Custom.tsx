import { useEffect, useState } from 'react';
import { useSite } from '../site';
import { STYLE_NAMES } from '../i18n';
import { formatPrice } from '../rugs';
import EnquiryForm from '../components/EnquiryForm';
import WhatsAppLink from '../components/WhatsAppLink';
import { STYLES, type Style } from '../types';

export default function Custom() {
  const { t, lang, settings } = useSite();
  const [style, setStyle] = useState<Style>('taznakht');
  const [width, setWidth] = useState('150');
  const [length, setLength] = useState('200');
  const [colours, setColours] = useState('');
  // Other pages can link here with a style or a colour, e.g. /custom?colours=Red#kilim
  useEffect(() => {
    const wanted = window.location.hash.slice(1) as Style;
    if (STYLES.includes(wanted)) setStyle(wanted);
    setColours(new URLSearchParams(window.location.search).get('colours')?.slice(0, 200) ?? '');
  }, []);

  const area = (Number(width) * Number(length)) / 10_000;
  const rate = style in settings.ratePerM2 ? settings.ratePerM2[style as keyof typeof settings.ratePerM2] : null;
  const estimate = rate && area > 0 ? formatPrice(Math.round((rate * area) / 10) * 10, settings.rateCurrency, lang) : '';
  const size = area > 0 ? `${width} × ${length} cm` : '';

  return (
    <div className="wrap max-w-5xl py-10 sm:py-14">
      <h1 className="page-title">{t.custom.title}</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-body">{t.custom.intro}</p>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
        <div className="card space-y-6 p-6">
          <fieldset>
            <legend className="label">{t.custom.style}</legend>
            <div className="flex flex-wrap gap-2">
              {STYLES.map((value) => (
                <button key={value} type="button" aria-pressed={style === value} onClick={() => setStyle(value)} className={`min-h-11 rounded-xl border px-4 text-sm font-semibold ${style === value ? 'border-garance bg-garance text-white' : 'border-line text-body hover:border-garance'}`}>
                  {STYLE_NAMES[lang][value]}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="grid grid-cols-2 gap-4">
            <label><span className="label">{t.custom.width}</span><input className="field" type="number" inputMode="numeric" min="30" max="1000" value={width} onChange={(e) => setWidth(e.target.value)} /></label>
            <label><span className="label">{t.custom.length}</span><input className="field" type="number" inputMode="numeric" min="30" max="1500" value={length} onChange={(e) => setLength(e.target.value)} /></label>
          </div>
          <label className="block"><span className="label">{t.custom.colours}</span><input className="field" value={colours} maxLength={200} onChange={(e) => setColours(e.target.value)} placeholder={t.custom.coloursHint} /></label>
          {area > 0 && (
            <div className="border-t border-line pt-5" aria-live="polite">
              <p className="text-body">{t.custom.area}: {area.toLocaleString({ en: 'en-GB', fr: 'fr-FR', de: 'de-DE' }[lang], { maximumFractionDigits: 2 })} m²</p>
              {estimate && <><p className="mt-1 text-2xl font-semibold text-garance">{t.custom.estimate}: {estimate}</p><p className="mt-1 text-sm text-muted">{t.custom.estimateNote}</p></>}
            </div>
          )}
        </div>
        <div className="card p-6">
          <EnquiryForm kind="custom" submitLabel={t.custom.send} details={{ style: STYLE_NAMES.en[style], size, colours, estimate }} />
          <WhatsAppLink className="btn-whatsapp mt-4 w-full" message={`${t.custom.title}: ${[STYLE_NAMES[lang][style], size, colours].filter(Boolean).join(', ')}`} />
        </div>
      </div>
    </div>
  );
}
