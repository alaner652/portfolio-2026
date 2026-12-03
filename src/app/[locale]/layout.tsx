/// <reference types="react/canary" />
import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { JetBrains_Mono, Noto_Sans_TC, Caveat } from 'next/font/google'
import { notFound } from 'next/navigation'
import { ViewTransition } from 'react'

import { Decor } from '@/components/april/Decor'
import { Footer } from '@/components/layout/Footer'
import { Nav } from '@/components/layout/Nav'
import { MotionProviders } from '@/components/motion/Providers'
import { SITE_CONFIG } from '@/constants'
import { DEFAULT_LOCALE, HTML_LANG, LOCALES, hasLocale, localePath } from '@/i18n/config'
import { getDict } from '@/i18n/dict'
import { languages } from '@/i18n/meta'
import { setLocale } from '@/i18n/server'

import '@fontsource/lxgw-wenkai-tc/chinese-traditional-400.css'
import '@fontsource/lxgw-wenkai-tc/chinese-traditional-700.css'
import '../globals.css'

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
})

const caveat = Caveat({
  variable: '--font-caveat',
  subsets: ['latin'],
  weight: 'variable',
})

const notoSansTC = Noto_Sans_TC({
  variable: '--font-noto-tc',
  weight: ['400', '500', '700', '900'],
  preload: false,
})

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale: raw } = await params
  const locale = hasLocale(raw) ? raw : DEFAULT_LOCALE
  const { title, description } = getDict(locale).site
  const url = localePath(locale, '/')
  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: { default: title, template: `%s | ${SITE_CONFIG.name}` },
    description,
    keywords: [
      'alaner652',
      'small R',
      'Systems Engineer',
      '系統工程師',
      'Software Engineer',
      'Roblox Scripter',
      'Security Research',
      'Next.js',
      'TypeScript',
      'Taipei',
    ],
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.name,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    alternates: { canonical: url, languages: languages('/') },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_CONFIG.name,
      locale: locale === 'en' ? 'en_US' : 'zh_TW',
      alternateLocale: locale === 'en' ? 'zh_TW' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: `@${SITE_CONFIG.handle}`,
    },
  }
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params
  if (!hasLocale(locale)) notFound()
  setLocale(locale)
  const d = getDict(locale)
  return (
    <html
      lang={HTML_LANG[locale]}
      className={`${jetbrainsMono.variable} ${notoSansTC.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col print:bg-white print:text-black">
        <a
          href="#main"
          className="focus:bg-surface focus:text-text focus:border-border sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-chip focus:border focus:px-4 focus:py-2 print:hidden"
        >
          {d.nav.skip}
        </a>
        <noscript>
          <style>{'[style*="opacity"]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <MotionProviders>
          <Nav />
          <main id="main" className="flex-1 pt-(--nav-h) print:pt-0">
            <ViewTransition default="page">{children}</ViewTransition>
          </main>
          <Footer />
          <Decor />
        </MotionProviders>
        <Analytics />
      </body>
    </html>
  )
}
