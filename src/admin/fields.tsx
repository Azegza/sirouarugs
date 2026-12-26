import { useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { LANG_NAMES } from '../i18n';
import { LANGS, type Lang, type LocalText } from '../types';
import { api } from './api';

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-sm text-muted">{hint}</span>}
    </label>
  );
}

export function TextField({ label, hint, value, onChange, ...rest }: { label: string; hint?: string; value: string; onChange: (v: string) => void } & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'>) {
  return <Field label={label} hint={hint}><input className="field" value={value} onChange={(e) => onChange(e.target.value)} {...rest} /></Field>;
}

export function NumberField({ label, hint, value, onChange }: { label: string; hint?: string; value: number | null; onChange: (v: number | null) => void }) {
  return <Field label={label} hint={hint}><input className="field" type="number" min="0" step="any" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} /></Field>;
}

export function SelectField<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void }) {
  return <Field label={label}><select className="field" value={value} onChange={(e) => onChange(e.target.value as T)}>{options.map(([v, name]) => <option key={v} value={v}>{name}</option>)}</select></Field>;
}

export function CheckField({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-garance" checked={checked} onChange={(e) => onChange(e.target.checked)} />{label}</label>;
}

/** One language switch for a group of translated texts. */
export function Translated({ texts, children }: { texts: LocalText[]; children: (lang: Lang) => ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  return (
    <fieldset className="space-y-4 rounded-xl border border-line p-4">
      <legend className="flex gap-1 px-1">
        {LANGS.map((l) => (
          <button key={l} type="button" aria-pressed={l === lang} onClick={() => setLang(l)} className={`min-h-11 rounded-lg px-4 text-sm font-semibold ${l === lang ? 'bg-garance text-white' : 'text-body hover:bg-sand'}`}>
            {LANG_NAMES[l]}{l !== 'en' && !texts[0][l] && ' (empty)'}
          </button>
        ))}
      </legend>
      {lang !== 'en' && <p className="text-sm text-muted">Visitors see the English text wherever this is empty.</p>}
      {children(lang)}
    </fieldset>
  );
}

export function LocalField({ label, hint, lang, value, onChange, rows }: { label: string; hint?: string; lang: Lang; value: LocalText; onChange: (v: LocalText) => void; rows?: number }) {
  const props = { className: 'field', lang, value: value[lang] ?? '', onChange: (e: { target: { value: string } }) => onChange({ ...value, [lang]: e.target.value }) };
  return <Field label={label} hint={hint}>{rows ? <textarea rows={rows} {...props} /> : <input {...props} />}</Field>;
}

export function Photos({ images, max, onChange }: { images: string[]; max: number; onChange: (images: string[]) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function upload(files: File[]) {
    setBusy(true);
    setError('');
    const added = [...images];
    try {
      for (const file of files.slice(0, max === 1 ? 1 : max - images.length)) {
        const { url } = await api<{ url: string }>('POST', '/photos', file);
        if (max === 1) added.length = 0;
        added.push(url);
      }
    } catch (e) {
      setError((e as Error).message);
    }
    onChange(added);
    setBusy(false);
  }
  const move = (from: number, to: number) => {
    const next = [...images];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
  };
  const button = 'flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-charcoal shadow disabled:opacity-40';
  return (
    <div>
      <span className="label">{max === 1 ? 'Photo' : 'Photos (the first one is the main photo)'}</span>
      {images.length > 0 && (
        <ul className="mb-3 flex flex-wrap gap-3">
          {images.map((src, i) => (
            <li key={src} className="relative">
              <img src={src} alt={`Photo ${i + 1}`} className="h-32 w-40 rounded-lg object-cover" />
              <div className="absolute inset-x-1 bottom-1 flex justify-between">
                {max > 1 && <button type="button" className={button} disabled={i === 0} aria-label={`Move photo ${i + 1} earlier`} onClick={() => move(i, i - 1)}><ArrowLeft className="h-4 w-4" /></button>}
                <button type="button" className={button} aria-label={`Remove photo ${i + 1}`} onClick={() => onChange(images.filter((_, j) => j !== i))}><X className="h-4 w-4" /></button>
                {max > 1 && <button type="button" className={button} disabled={i === images.length - 1} aria-label={`Move photo ${i + 1} later`} onClick={() => move(i, i + 1)}><ArrowRight className="h-4 w-4" /></button>}
              </div>
            </li>
          ))}
        </ul>
      )}
      <input type="file" accept="image/jpeg,image/png,image/webp" multiple={max > 1} disabled={busy} aria-label="Add photos" className="field"
        onChange={(e) => { const files = [...(e.target.files ?? [])]; e.target.value = ''; if (files.length) void upload(files); }} />
      {busy && <p role="status" className="mt-2 text-sm">Uploading…</p>}
      {error && <p role="alert" className="mt-2 text-sm font-medium text-[#8A1C12]">{error}</p>}
    </div>
  );
}
