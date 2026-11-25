import {
  AboutHero,
  Beliefs,
  Riding,
  SkillList,
  Timeline,
} from '@/components/sections/AboutSections'
import { pageMeta } from '@/i18n/meta'
import { initLocale } from '@/i18n/server'

export function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  return params.then(({ locale }) => pageMeta(locale, 'about', '/about', 'profile'))
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  await initLocale(params)
  return (
    <>
      <AboutHero />
      <Beliefs />
      <Timeline />
      <SkillList />
      <Riding />
    </>
  )
}
