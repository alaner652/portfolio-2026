import { cache } from 'react'

import { DEFAULT_LOCALE, hasLocale, type Locale } from '@/i18n/config'
import { getDict } from '@/i18n/dict'

const store = cache(() => ({ locale: DEFAULT_LOCALE as Locale }))

export function setLocale(locale: Locale) {
  store().locale = locale
}

export function getLocale(): Locale {
  return store().locale
}

export function t() {
  return getDict(getLocale())
}

export async function initLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params
  const l: Locale = hasLocale(locale) ? locale : DEFAULT_LOCALE
  setLocale(l)
  return l
}
