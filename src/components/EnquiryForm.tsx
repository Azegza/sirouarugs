import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { useSite } from '../site';
import type { EnquiryKind } from '../types';

interface Props {
  kind: EnquiryKind;
  rugId?: number;
  details?: Record<string, string>;
  defaultMessage?: string;
  submitLabel?: string;
}

export default function EnquiryForm({ kind, rugId, details, defaultMessage = '', submitLabel }: Props) {
  const { t, lang, url } = useSite();
  const id = useId();
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');
  // The form only works with JavaScript, so it stays disabled until the page is ready.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state !== 'done') return;
    // The page gets shorter when the form goes away, so bring the answer back into view.
    doneRef.current?.focus({ preventScroll: true });
    doneRef.current?.scrollIntoView({ block: 'center' });
  }, [state]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    if (!fields.email.trim() && !fields.phone.trim()) return setError(t.form.contactMissing);
    setError('');
    setState('sending');
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, kind, rugId, details, lang }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setState('done');
    } catch {
      setState('idle');
      setError(t.form.failed);
    }
  }

  if (state === 'done') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-xl bg-[#E8F3EC] p-6 text-[#14532D] outline-none">
        <p className="flex items-center gap-2 text-lg font-semibold"><Check aria-hidden /> {t.form.doneTitle}</p>
        <p className="mt-1">{t.form.done}</p>
      </div>
    );
  }

  const input = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label className="label" htmlFor={`${id}-${name}`}>{label}</label>
      <input className="field" id={`${id}-${name}`} name={name} {...props} />
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-4">
      {input('name', t.form.name, { required: true, maxLength: 120, autoComplete: 'name' })}
      <div>
        <div className="grid gap-4 sm:grid-cols-2">
          {input('email', t.form.email, { type: 'email', maxLength: 200, autoComplete: 'email' })}
          {input('phone', t.form.phone, { type: 'tel', maxLength: 40, autoComplete: 'tel' })}
        </div>
        <p className="mt-1.5 text-sm text-muted">{t.form.contactHint}</p>
      </div>
      {input('country', t.form.country, { maxLength: 80, autoComplete: 'country-name' })}
      <div>
        <label className="label" htmlFor={`${id}-message`}>{t.form.message}</label>
        <textarea className="field" id={`${id}-message`} name="message" rows={4} maxLength={4000} required={kind === 'general'} defaultValue={defaultMessage} />
      </div>
      <div className="hidden" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {error && <p role="alert" className="rounded-lg bg-[#FDECEA] p-3 text-sm font-medium text-[#8A1C12]">{error}</p>}
      <button type="submit" className="btn w-full" disabled={!ready || state === 'sending'}>
        {state === 'sending' ? t.form.sending : submitLabel ?? t.form.send}
      </button>
      <p className="text-sm text-muted">{t.form.privacy} <a className="underline" href={url('/privacy')}>{t.form.privacyLink}</a></p>
    </form>
  );
}
