'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'

import { localePath, splitLocale, type Locale } from '@/i18n/config'
import { getDict } from '@/i18n/dict'

export function useLocale(): Locale {
  return splitLocale(usePathname()).locale
}

export function useDict() {
  return getDict(useLocale())
}

export function LLink({ href, ...rest }: ComponentProps<typeof NextLink> & { href: string }) {
  const locale = useLocale()
  const internal = href.startsWith('/')
  return <NextLink href={internal ? localePath(locale, href) : href} {...rest} />
}
