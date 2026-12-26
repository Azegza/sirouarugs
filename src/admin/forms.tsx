import { useState, type FormEvent, type ReactNode } from 'react';
import { AVAILABILITY_NAMES, STYLE_NAMES } from '../i18n';
import { AVAILABILITY, CURRENCIES, STYLES, type Article, type Rug, type Settings } from '../types';
import { api } from './api';
import { CheckField, LocalField, NumberField, Photos, SelectField, TextField, Translated } from './fields';

export const newRug = (): Rug => ({
  id: 0, slug: '', style: 'taznakht', availability: 'available', published: false, sample: false,
  title: { en: '' }, description: { en: '' }, material: { en: '' }, price: null, currency: 'MAD',
  widthCm: null, lengthCm: null, weaver: '', images: [], updatedAt: '',
});

export const newArticle = (): Article => ({
  id: 0, slug: '', published: false, sample: false, title: { en: '' }, excerpt: { en: '' }, body: { en: '' },
  image: '', publishedAt: new Date().toISOString().slice(0, 10), updatedAt: '',
});

const currencies = CURRENCIES.map((c) => [c, c] as const);

function Form({ title, save, onDone, onCancel, children }: { title: string; save: () => Promise<unknown>; onDone: () => void; onCancel?: () => void; children: ReactNode }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await save();
      onDone();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit} className="card max-w-3xl space-y-6 p-5 sm:p-8">
      <h2 className="font-serif text-2xl font-semibold">{title}</h2>
      {children}
      {error && <p role="alert" className="rounded-lg bg-[#FDECEA] p-3 font-medium text-[#8A1C12]">{error}</p>}
      <div className="flex gap-3">
        <button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        {onCancel && <button type="button" className="btn-quiet" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

const saveTo = (path: string, item: { id: number }) => (item.id ? api('PUT', `${path}/${item.id}`, item) : api('POST', path, item));
const slugHint = 'The end of the page link. Leave empty to make it from the English title.';

export function RugForm({ rug: initial, onDone, onCancel }: { rug: Rug; onDone: () => void; onCancel: () => void }) {
  const [rug, setRug] = useState(initial);
  const set = (change: Partial<Rug>) => setRug((r) => ({ ...r, ...change }));
  return (
    <Form title={rug.id ? 'Edit rug' : 'Add a rug'} save={() => saveTo('/rugs', rug)} onDone={onDone} onCancel={onCancel}>
      <Photos images={rug.images} max={12} onChange={(images) => set({ images })} />
      <Translated texts={[rug.title]}>
        {(lang) => <>
          <LocalField label="Title" lang={lang} value={rug.title} onChange={(title) => set({ title })} />
          <LocalField label="Description" lang={lang} rows={6} value={rug.description} onChange={(description) => set({ description })} />
          <LocalField label="Material" lang={lang} value={rug.material} onChange={(material) => set({ material })} />
        </>}
      </Translated>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label="Style" value={rug.style} options={STYLES.map((s) => [s, STYLE_NAMES.en[s]] as const)} onChange={(style) => set({ style })} />
        <SelectField label="Availability" value={rug.availability} options={AVAILABILITY.map((a) => [a, AVAILABILITY_NAMES.en[a]] as const)} onChange={(availability) => set({ availability })} />
        <NumberField label="Width (cm)" value={rug.widthCm} onChange={(widthCm) => set({ widthCm })} />
        <NumberField label="Length (cm)" value={rug.lengthCm} onChange={(lengthCm) => set({ lengthCm })} />
        <NumberField label="Price" hint="Leave empty to show “Price on request”." value={rug.price} onChange={(price) => set({ price })} />
        <SelectField label="Currency" value={rug.currency} options={currencies} onChange={(currency) => set({ currency })} />
        <TextField label="Woven by" hint="Optional. Only with the weaver’s agreement." value={rug.weaver} onChange={(weaver) => set({ weaver })} />
        <TextField label="Page link" hint={slugHint} value={rug.slug} onChange={(slug) => set({ slug })} />
      </div>
      <div>
        <CheckField label="Show on the site" checked={rug.published} onChange={(published) => set({ published })} />
        <CheckField label="This is an example, not a real rug" checked={rug.sample} onChange={(sample) => set({ sample })} />
      </div>
    </Form>
  );
}

export function ArticleForm({ article: initial, onDone, onCancel }: { article: Article; onDone: () => void; onCancel: () => void }) {
  const [article, setArticle] = useState(initial);
  const set = (change: Partial<Article>) => setArticle((a) => ({ ...a, ...change }));
  return (
    <Form title={article.id ? 'Edit article' : 'Write an article'} save={() => saveTo('/articles', article)} onDone={onDone} onCancel={onCancel}>
      <Photos images={article.image ? [article.image] : []} max={1} onChange={([image = '']) => set({ image })} />
      <Translated texts={[article.title]}>
        {(lang) => <>
          <LocalField label="Title" lang={lang} value={article.title} onChange={(title) => set({ title })} />
          <LocalField label="Short summary" hint="Shown in lists and in Google results." lang={lang} rows={2} value={article.excerpt} onChange={(excerpt) => set({ excerpt })} />
          <LocalField label="Text" hint="Leave an empty line between paragraphs. ## Heading, **bold**, - list, [link text](https://…)" lang={lang} rows={16} value={article.body} onChange={(body) => set({ body })} />
        </>}
      </Translated>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Date" type="date" value={article.publishedAt} onChange={(publishedAt) => set({ publishedAt })} />
        <TextField label="Page link" hint={slugHint} value={article.slug} onChange={(slug) => set({ slug })} />
      </div>
      <div>
        <CheckField label="Show on the site" checked={article.published} onChange={(published) => set({ published })} />
        <CheckField label="This is an example article" checked={article.sample} onChange={(sample) => set({ sample })} />
      </div>
    </Form>
  );
}

export function SettingsForm({ settings: initial, emailReady, onDone }: { settings: Settings; emailReady: boolean; onDone: () => void }) {
  const [settings, setSettings] = useState(initial);
  const set = (change: Partial<Settings>) => setSettings((s) => ({ ...s, ...change }));
  const setRate = (change: Partial<Settings['ratePerM2']>) => set({ ratePerM2: { ...settings.ratePerM2, ...change } });
  return (
    <Form title="Store details" save={() => api('PUT', '/settings', settings)} onDone={onDone}>
      <p className="text-body">Anything you leave empty is not shown on the site.</p>
      <h3 className="font-semibold">Where enquiries go</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="WhatsApp number" hint="With the country code, for example +212 6 12 34 56 78." type="tel" value={settings.whatsapp} onChange={(whatsapp) => set({ whatsapp })} />
        <TextField label="Email new enquiries to" hint={emailReady ? 'Not shown to visitors.' : 'Email is not set up on the server yet, so enquiries only appear on this page.'} type="email" value={settings.notifyEmail} onChange={(notifyEmail) => set({ notifyEmail })} />
      </div>
      <h3 className="font-semibold">Shown on the site</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Site name" value={settings.brand} onChange={(brand) => set({ brand })} />
        <TextField label="Store name" value={settings.storeName} onChange={(storeName) => set({ storeName })} />
        <TextField label="Phone" type="tel" value={settings.phone} onChange={(phone) => set({ phone })} />
        <TextField label="Public email" type="email" value={settings.email} onChange={(email) => set({ email })} />
        <TextField label="Instagram link" type="url" value={settings.instagram} onChange={(instagram) => set({ instagram })} />
        <TextField label="Facebook link" type="url" value={settings.facebook} onChange={(facebook) => set({ facebook })} />
      </div>
      <TextField label="Address" value={settings.address} onChange={(address) => set({ address })} />
      <Translated texts={[settings.about]}>{(lang) => <LocalField label="About us" lang={lang} rows={8} value={settings.about} onChange={(about) => set({ about })} />}</Translated>
      <h3 className="font-semibold">Price per m² for custom rugs</h3>
      <p className="text-sm text-muted">Visitors see an estimate for each style that has a price here.</p>
      <div className="grid gap-4 sm:grid-cols-4">
        <NumberField label="Taznakht" value={settings.ratePerM2.taznakht} onChange={(taznakht) => setRate({ taznakht })} />
        <NumberField label="Zanafi" value={settings.ratePerM2.zanafi} onChange={(zanafi) => setRate({ zanafi })} />
        <NumberField label="Kilim" value={settings.ratePerM2.kilim} onChange={(kilim) => setRate({ kilim })} />
        <SelectField label="Currency" value={settings.rateCurrency} options={currencies} onChange={(rateCurrency) => set({ rateCurrency })} />
      </div>
    </Form>
  );
}
