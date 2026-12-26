import { createContext, useContext } from 'react';
import { TEXTS, localUrl, tr } from './i18n';
import type { LocalText, PageData } from './types';

const SiteContext = createContext<PageData | null>(null);
export const SiteProvider = SiteContext.Provider;

/** Page data plus helpers bound to the current language. */
export function useSite() {
  const data = useContext(SiteContext)!;
  return {
    ...data,
    t: TEXTS[data.lang],
    url: (path: string) => localUrl(data.lang, path),
    tr: (text: LocalText) => tr(text, data.lang),
  };
}
