import { useSite } from '../site';
import EnquiryForm from '../components/EnquiryForm';
import RichText from '../components/RichText';
import WhatsAppLink from '../components/WhatsAppLink';

const narrow = 'mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14';

export function About() {
  const { t, url, tr, settings } = useSite();
  return (
    <div className={narrow}>
      <h1 className="page-title mb-6">{t.about.title}</h1>
      <div className="text-lg"><RichText text={tr(settings.about) || t.about.fallback} /></div>
      {(settings.storeName || settings.address) && (
        <section className="card mt-10 p-6">
          <h2 className="mb-2 font-serif text-xl font-semibold">{t.about.storeTitle}</h2>
          <p className="font-semibold">{settings.storeName}</p>
          <p className="whitespace-pre-line text-body">{settings.address}</p>
        </section>
      )}
      <a className="btn mt-8" href={url('/contact')}>{t.nav.contact}</a>
    </div>
  );
}

export function Contact() {
  const { t, settings } = useSite();
  return (
    <div className={narrow}>
      <h1 className="page-title">{t.contact.title}</h1>
      <p className="mb-8 mt-3 text-lg text-body">{t.contact.intro}</p>
      <div className="card p-6">
        <WhatsAppLink className="btn-whatsapp mb-6 w-full" />
        <EnquiryForm kind="general" />
      </div>
      {settings.address && <p className="mt-8 whitespace-pre-line text-body"><strong className="block text-charcoal">{t.contact.address}</strong>{settings.address}</p>}
    </div>
  );
}

export function Privacy() {
  const { t } = useSite();
  return (
    <div className={narrow}>
      <h1 className="page-title mb-8">{t.privacy.title}</h1>
      <div className="space-y-7">
        {t.privacy.body.map(([title, text]) => <section key={title}><h2 className="mb-1 font-serif text-xl font-semibold">{title}</h2><p className="leading-relaxed text-body">{text}</p></section>)}
      </div>
    </div>
  );
}

export function NotFound() {
  const { t, url } = useSite();
  return (
    <div className={`${narrow} text-center`}>
      <h1 className="page-title">{t.notFound.title}</h1>
      <p className="mb-8 mt-3 text-body">{t.notFound.text}</p>
      <a className="btn" href={url('/rugs')}>{t.home.seeRugs}</a>
    </div>
  );
}
