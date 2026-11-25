export const LOCALES = ['zh', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'zh'

export function hasLocale(x: string): x is Locale {
  return (LOCALES as readonly string[]).includes(x)
}

export const HTML_LANG: Record<Locale, string> = { zh: 'zh-Hant', en: 'en' }

export function localePath(locale: Locale, path: string) {
  if (locale === DEFAULT_LOCALE) return path
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

export function splitLocale(pathname: string): { locale: Locale; path: string } {
  for (const l of LOCALES) {
    if (pathname === `/${l}`) return { locale: l, path: '/' }
    if (pathname.startsWith(`/${l}/`)) return { locale: l, path: pathname.slice(l.length + 1) }
  }
  return { locale: DEFAULT_LOCALE, path: pathname }
}
