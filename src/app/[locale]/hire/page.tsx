import {
  Cases,
  EndCta,
  Faq,
  HireHero,
  Process,
  Receipts,
  Reviews,
  Services,
} from '@/components/sections/HireSections'
import { pageMeta } from '@/i18n/meta'
import { initLocale } from '@/i18n/server'

export function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return params.then(({ locale }) => pageMeta(locale, 'hire', '/hire', 'website'))
}

export default async function HirePage({ params }: { params: Promise<{ locale: string }> }) {
  await initLocale(params)
  return (
    <>
      <HireHero />
      <Reviews />
      <Services />
      <Cases />
      <Receipts />
      <Process />
      <Faq />
      <EndCta />
    </>
  )
}
