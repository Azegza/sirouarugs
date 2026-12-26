import { useSite } from '../site';
import WhatsAppLink from './WhatsAppLink';

export default function Footer() {
  const { t, url, settings } = useSite();
  const links = [
    ['/rugs', t.nav.rugs], ['/custom', t.nav.custom], ['/blog', t.nav.blog],
    ['/about', t.nav.about], ['/contact', t.nav.contact], ['/privacy', t.nav.privacy],
  ];
  return (
    <footer className="bg-[#1C1917] py-12 text-[#EDEAE4]">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div className="space-y-2">
          <p className="font-serif text-xl font-bold">{settings.brand}</p>
          <p className="text-sm text-[#C9C2B8]">{t.tagline}</p>
          {settings.address && <p className="whitespace-pre-line text-sm text-[#C9C2B8]">{settings.address}</p>}
        </div>
        <nav className="grid grid-cols-2 gap-x-6 text-sm">
          {links.map(([href, label]) => <a key={href} href={url(href)} className="py-2 hover:underline">{label}</a>)}
        </nav>
        <div className="flex flex-col items-start gap-2 text-sm">
          <WhatsAppLink className="btn-whatsapp mb-2" />
          {settings.phone && <a className="py-1 hover:underline" href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}>{settings.phone}</a>}
          {settings.email && <a className="py-1 hover:underline" href={`mailto:${settings.email}`}>{settings.email}</a>}
          {settings.instagram && <a className="py-1 hover:underline" href={settings.instagram} rel="noopener">Instagram</a>}
          {settings.facebook && <a className="py-1 hover:underline" href={settings.facebook} rel="noopener">Facebook</a>}
        </div>
      </div>
    </footer>
  );
}
