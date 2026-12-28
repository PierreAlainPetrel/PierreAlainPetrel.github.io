export type Locale = 'en' | 'fr';

export function alternateLocale(lang: Locale): Locale {
  return lang === 'fr' ? 'en' : 'fr';
}

/** Prefixes a root-relative path with the deployment base (GitHub Pages sub-path or "/"). */
export function withBase(path: string): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path;
}

export function pathWithLocale(path: string, lang: Locale): string {
  const localized = lang === 'fr' ? `/fr${path}` : path;
  return withBase(localized.endsWith('/') ? localized : `${localized}/`);
}
