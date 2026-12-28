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

/** The site has two interfaces showing the same content. Each one lives under its own folder. */
export type View = 'classic' | 'geek';

export function viewPath(view: View, path: string, lang: Locale): string {
  return pathWithLocale(`/${view}${path === '/' ? '' : path}`, lang);
}

/** Source picture of the geek interface's character screen. The API shares BirdHelp's. */
export function glyphArt(slug: string): string {
  return withBase(`/glyphs/${slug === 'api-birdhelp' ? 'birdhelp' : slug}.webp`);
}

/** The text a picture is typed with. */
export function glyphWords(words: string[]): string {
  return words.join('/').replaceAll(' ', '') + '/';
}
