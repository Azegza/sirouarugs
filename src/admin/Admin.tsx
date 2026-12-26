import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { ENQUIRY_STATUSES, type Article, type Enquiry, type EnquiryStatus, type Rug } from '../types';
import { ApiError, api, type AdminData } from './api';
import { TextField } from './fields';
import { ArticleForm, RugForm, SettingsForm, newArticle, newRug } from './forms';

type Tab = 'enquiries' | 'rugs' | 'articles' | 'settings';
const TABS: [Tab, string][] = [['enquiries', 'Enquiries'], ['rugs', 'Rugs'], ['articles', 'Articles'], ['settings', 'Store details']];
const STATUS_NAMES: Record<EnquiryStatus, string> = { new: 'New', contacted: 'Answered', won: 'Sold', lost: 'No sale' };

export default function Admin() {
  const [data, setData] = useState<AdminData | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [tab, setTab] = useState<Tab>('enquiries');
  const [rug, setRug] = useState<Rug | null>(null);
  const [article, setArticle] = useState<Article | null>(null);

  const load = useCallback(async () => {
    try {
      setData(await api<AdminData>('GET', '/data'));
      setSignedOut(false);
      setError('');
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) setSignedOut(true);
      else setError((e as Error).message);
    }
  }, []);
  useEffect(() => void load(), [load]);

  if (signedOut) return <Login onDone={load} />;
  if (!data) return <p className="p-10" role="status">{error || 'Loading…'}</p>;

  const saved = async () => {
    setRug(null);
    setArticle(null);
    await load();
    setNotice('Saved.');
  };
  const act = async (action: () => Promise<unknown>) => {
    try {
      await action();
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
  };
  const fresh = data.enquiries.filter((e) => e.status === 'new').length;

  return (
    <div className="wrap max-w-6xl py-8 text-charcoal">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-semibold">{data.settings.brand}</h1>
        <div className="flex gap-5"><a className="link py-3" href="/">See the site</a><button className="link py-3" onClick={() => act(() => api('POST', '/logout'))}>Sign out</button></div>
      </header>
      <nav className="mb-8 flex flex-wrap gap-2">
        {TABS.map(([key, name]) => (
          <button key={key} aria-current={tab === key ? 'page' : undefined} onClick={() => { setTab(key); setRug(null); setArticle(null); setNotice(''); setError(''); }} className={`min-h-11 rounded-xl border px-5 font-semibold ${tab === key ? 'border-garance bg-garance text-white' : 'border-line bg-white text-body'}`}>
            {name}{key === 'enquiries' && fresh > 0 && ` (${fresh} new)`}
          </button>
        ))}
      </nav>
      {error && <p role="alert" className="mb-6 rounded-lg bg-[#FDECEA] p-3 font-medium text-[#8A1C12]">{error}</p>}
      {notice && <p role="status" className="mb-6 rounded-lg bg-[#E8F3EC] p-3 font-medium text-[#14532D]">{notice}</p>}

      {tab === 'enquiries' && <Enquiries data={data} act={act} />}
      {tab === 'rugs' && (rug
        ? <RugForm rug={rug} onDone={saved} onCancel={() => setRug(null)} />
        : <List<Rug> items={data.rugs} add="Add a rug" path="/rugs" photo={(r) => r.images[0]} onAdd={() => setRug(newRug())} onEdit={setRug} act={act} />)}
      {tab === 'articles' && (article
        ? <ArticleForm article={article} onDone={saved} onCancel={() => setArticle(null)} />
        : <List<Article> items={data.articles} add="Write an article" path="/articles" livePath="/blog" photo={(a) => a.image} onAdd={() => setArticle(newArticle())} onEdit={setArticle} act={act} />)}
      {tab === 'settings' && <SettingsForm settings={data.settings} emailReady={data.emailReady} onDone={saved} />}
    </div>
  );
}

function Login({ onDone }: { onDone: () => Promise<void> }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  async function submit(event: FormEvent) {
    event.preventDefault();
    setError('');
    try {
      await api('POST', '/login', { password });
      await onDone();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  return (
    <form onSubmit={submit} className="card mx-auto mt-24 w-[min(24rem,90vw)] space-y-5 p-6">
      <h1 className="font-serif text-2xl font-semibold">Manage the site</h1>
      <TextField label="Password" type="password" autoComplete="current-password" required autoFocus value={password} onChange={setPassword} />
      {error && <p role="alert" className="font-medium text-[#8A1C12]">{error}</p>}
      <button className="btn w-full">Sign in</button>
    </form>
  );
}

type Act = (action: () => Promise<unknown>) => Promise<void>;

/** Asks for a second press instead of opening a browser dialog. */
function DeleteButton({ onDelete }: { onDelete: () => void }) {
  const [sure, setSure] = useState(false);
  return <button className="min-h-11 px-2 font-semibold text-[#8A1C12] underline underline-offset-4" onBlur={() => setSure(false)} onClick={() => (sure ? onDelete() : setSure(true))}>{sure ? 'Delete for good?' : 'Delete'}</button>;
}

function List<T extends Rug | Article>({ items, add, path, livePath = path, photo, onAdd, onEdit, act }: { items: T[]; add: string; path: string; livePath?: string; photo: (item: T) => string | undefined; onAdd: () => void; onEdit: (item: T) => void; act: Act }) {
  return (
    <>
      <button className="btn mb-6" onClick={onAdd}>{add}</button>
      {!items.length && <p className="text-body">Nothing here yet.</p>}
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className="card flex flex-wrap items-center gap-4 p-3">
            {photo(item) ? <img src={photo(item)} alt="" className="h-16 w-20 rounded-lg object-cover" /> : <span className="h-16 w-20 rounded-lg bg-sand" />}
            <div className="min-w-40 flex-1">
              <p className="font-semibold">{item.title.en}</p>
              <p className="text-sm text-muted">{item.published ? 'On the site' : 'Hidden'}{item.sample && ' · Example'}</p>
            </div>
            <div className="flex items-center gap-3">
              {item.published && <a className="link py-2" href={`${livePath}/${item.slug}`}>View</a>}
              <button className="link min-h-11" onClick={() => onEdit(item)}>Edit</button>
              <DeleteButton onDelete={() => act(() => api('DELETE', `${path}/${item.id}`))} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Enquiries({ data, act }: { data: AdminData; act: Act }) {
  const { enquiries, whatsappClicks } = data;
  return (
    <>
      <p className="mb-6 text-body">Form enquiries: {enquiries.length}. WhatsApp button pressed: {whatsappClicks} times.</p>
      {!enquiries.length && <p className="text-body">No enquiries yet.</p>}
      <ul className="space-y-4">{enquiries.map((e) => <EnquiryCard key={e.id} enquiry={e} act={act} />)}</ul>
    </>
  );
}

function EnquiryCard({ enquiry: e, act }: { enquiry: Enquiry; act: Act }) {
  const facts = [['Rug', e.rugTitle], ...Object.entries(e.details), ['Country', e.country], ['Language', e.lang.toUpperCase()]].filter(([, v]) => v);
  return (
    <li className={`card p-5 ${e.status === 'new' ? 'border-l-4 border-l-garance' : ''}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-lg font-semibold">{e.name}</p>
          <p className="text-sm text-muted">{new Date(e.createdAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</p>
        </div>
        <label className="flex items-center gap-2 text-sm">Status
          <select className="field w-auto" value={e.status} onChange={(ev) => act(() => api('PUT', `/enquiries/${e.id}`, { status: ev.target.value }))}>
            {ENQUIRY_STATUSES.map((s) => <option key={s} value={s}>{STATUS_NAMES[s]}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-2 flex flex-wrap gap-x-5">
        {e.email && <a className="link py-1" href={`mailto:${encodeURIComponent(e.email)}`}>{e.email}</a>}
        {e.phone && <a className="link py-1" href={`tel:${e.phone.replace(/[^\d+]/g, '')}`}>{e.phone}</a>}
      </p>
      <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1">{facts.map(([k, v]) => <div key={k} className="flex gap-1.5"><dt className="capitalize text-muted">{k}:</dt><dd>{v}</dd></div>)}</dl>
      {e.message && <p className="mt-3 whitespace-pre-line rounded-lg bg-ecru-wool p-4">{e.message}</p>}
      <div className="mt-2 text-right"><DeleteButton onDelete={() => act(() => api('DELETE', `/enquiries/${e.id}`))} /></div>
    </li>
  );
}
