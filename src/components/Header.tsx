import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import BerberLogo from './BerberLogo';
import { useSite } from '../site';
import { LANG_NAMES, localUrl } from '../i18n';
import { LANGS } from '../types';

export default function Header() {
  const { t, lang, path, url, settings } = useSite();
  const [open, setOpen] = useState(false);
  const links = [
    ['/rugs', t.nav.rugs],
    ['/custom', t.nav.custom],
    ['/blog', t.nav.blog],
    ['/about', t.nav.about],
    ['/contact', t.nav.contact],
  ];
  const current = (href: string) => path === href || path.startsWith(`${href}/`);

  const languages = (
    <nav aria-label={t.language} className="flex gap-1">
      {LANGS.map((l) => (
        <a
          key={l}
          href={localUrl(l, path)}
          hrefLang={l}
          lang={l}
          title={LANG_NAMES[l]}
          aria-current={l === lang ? 'true' : undefined}
          className={`flex min-h-11 min-w-10 items-center justify-center rounded-lg text-sm font-semibold uppercase ${l === lang ? 'bg-garance text-white' : 'text-body hover:bg-[#F2EFE9]'}`}
        >
          {l}
        </a>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">{t.skip}</a>
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <a href={url('/')} className="flex min-w-0 items-center gap-3">
          <BerberLogo className="h-11 w-11 shrink-0" />
          <span className="min-w-0">
            <span className="block truncate font-serif text-xl font-bold tracking-wide sm:text-2xl">{settings.brand}</span>
            <span className="block truncate text-xs text-muted">{t.tagline}</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([href, label]) => (
            <a key={href} href={url(href)} aria-current={current(href) ? 'page' : undefined} className={`text-sm font-semibold ${current(href) ? 'text-garance underline decoration-2 underline-offset-8' : 'text-body hover:text-garance'}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">{languages}</div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={t.menu} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-[#F2EFE9] lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-line px-4 pb-5 pt-2 sm:px-6 lg:hidden">
          <nav className="mb-4 flex flex-col">
            {links.map(([href, label]) => (
              <a key={href} href={url(href)} aria-current={current(href) ? 'page' : undefined} className={`border-b border-line py-3.5 font-semibold ${current(href) ? 'text-garance' : ''}`}>{label}</a>
            ))}
          </nav>
          {languages}
        </div>
      )}
    </header>
  );
}
