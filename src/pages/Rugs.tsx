import { useSite } from '../site';
import { STYLE_NAMES } from '../i18n';
import RugCard from '../components/RugCard';
import { STYLES, type Rug, type RugFilters } from '../types';

/** The filters are a plain form, so every filtered list has its own link to share. */
export default function Rugs({ rugs, filters }: { rugs: Rug[]; filters: RugFilters }) {
  const { t, lang, url } = useSite();
  const filtered = !!(filters.style || filters.size || filters.q);
  return (
    <div className="wrap py-10 sm:py-14">
      <h1 className="page-title">{t.rugs.title}</h1>
      <form action={url('/rugs')} className="my-8 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr_auto]">
        <label><span className="label">{t.rugs.style}</span>
          <select className="field" name="style" defaultValue={filters.style}>
            <option value="">{t.rugs.anyStyle}</option>
            {STYLES.map((style) => <option key={style} value={style}>{STYLE_NAMES[lang][style]}</option>)}
          </select>
        </label>
        <label><span className="label">{t.rugs.size}</span>
          <select className="field" name="size" defaultValue={filters.size}>
            <option value="">{t.rugs.anySize}</option>
            {(['small', 'medium', 'large'] as const).map((size) => <option key={size} value={size}>{t.rugs[size]}</option>)}
          </select>
        </label>
        <label><span className="label">{t.rugs.search}</span>
          <input className="field" type="search" name="q" defaultValue={filters.q} placeholder={t.rugs.searchHint} />
        </label>
        <div className="flex items-center gap-4">
          <button className="btn">{t.rugs.apply}</button>
          {filtered && <a className="link py-3" href={url('/rugs')}>{t.rugs.reset}</a>}
        </div>
      </form>
      {rugs.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{rugs.map((rug) => <RugCard key={rug.id} rug={rug} />)}</div>
      ) : (
        <div className="card p-8 text-center">
          <p className="mb-5 text-body">{filtered ? t.rugs.none : t.home.empty}</p>
          <a className="btn" href={url('/custom')}>{t.rugs.askCustom}</a>
        </div>
      )}
    </div>
  );
}
