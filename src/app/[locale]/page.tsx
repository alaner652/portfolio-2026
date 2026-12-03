import { Corner } from '@/components/april/Corner'
import { Guestbook } from '@/components/april/Guestbook'
import { Bento } from '@/components/home/Bento'
import { Caps } from '@/components/home/Caps'
import { Hero } from '@/components/home/Hero'
import { Work } from '@/components/home/Work'
import { Writing } from '@/components/home/Writing'
import { SITE_CONFIG } from '@/constants'
import { initLocale } from '@/i18n/server'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  email: `mailto:${SITE_CONFIG.email}`,
  sameAs: [
    SITE_CONFIG.github,
    SITE_CONFIG.instagram,
    SITE_CONFIG.threads,
    SITE_CONFIG.discord,
    SITE_CONFIG.linkedin,
  ].filter(Boolean),
  jobTitle: 'Systems Engineer',
  description: SITE_CONFIG.description,
  address: { '@type': 'PostalAddress', addressLocality: 'Taipei', addressCountry: 'TW' },
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  await initLocale(params)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <Corner />
      <Work />
      <Caps />
      <Bento />
      <Writing limit={3} />
      <Guestbook />
    </>
  )
}
