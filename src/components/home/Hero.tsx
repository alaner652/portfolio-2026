import Image from 'next/image'


import { Chars } from '@/components/motion/Chars'
import { HeroDrift } from '@/components/motion/HeroDrift'
import { Reveal } from '@/components/motion/Reveal'
import { SITE_CONFIG } from '@/constants'
import { LLink as Link } from '@/i18n/client'
import { t } from '@/i18n/server'
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from '@/lib/button'
import { charsEnd } from '@/lib/motion'

export function Hero() {
  const d = t().home
  const LINE_1 = d.line1
  const LINE_2 = d.line2
  const photo = SITE_CONFIG.heroPhoto
  const t1 = 0.1
  const t2 = charsEnd(LINE_1, t1)
  const tCta = charsEnd(LINE_2, t2) + 0.1
  return (
    <section
      className={
        photo
          ? 'relative flex min-h-[78svh] flex-col justify-end overflow-hidden md:min-h-[min(800px,92svh)]'
          : 'relative flex min-h-[64svh] flex-col justify-center overflow-hidden md:min-h-[min(680px,78svh)]'
      }
      data-nav-overlay=""
    >
      {!photo && <div aria-hidden="true" className="stripes fade-down absolute inset-0" />}
      {photo && (
        <>
          <Image
            src={photo}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,16,19,.92)_0%,rgba(14,16,19,.55)_42%,rgba(14,16,19,0)_70%),linear-gradient(0deg,#0e1013_0%,rgba(14,16,19,0)_28%)]"
          />
        </>
      )}
      <HeroDrift className={photo ? 'wrap relative pb-8 md:pb-16' : 'wrap relative py-10 md:py-14'}>
        <Reveal load small as="p" className="font-hand text-accent text-[26px] md:text-[34px]">
          {d.hi}
        </Reveal>
        <h1
          aria-label={LINE_1 + LINE_2}
          className="text-text mt-1.5 text-[clamp(38px,10.6vw,48px)] leading-[1.08] font-black tracking-[-0.04em] md:mt-2.5 md:text-[clamp(64px,7.2vw,104px)] md:leading-[1.02] md:tracking-[-0.045em]"
        >
          <Chars text={LINE_1} delay={t1} />
          <Chars text={LINE_2} delay={t2} accent={d.accent} />
        </h1>
        <Reveal
          load
          small
          as="p"
          delay={tCta}
          className="text-text-body mt-5 max-w-[34em] text-base leading-[1.8] md:mt-7 md:text-xl"
        >
          {d.tagline}
        </Reveal>
        <Reveal load small delay={tCta + 0.1} className="mt-6 flex flex-wrap gap-3 md:mt-9">
          <Link href="/projects" className={BUTTON_PRIMARY}>
            {d.cta}
          </Link>
          <a href="#contact" className={BUTTON_SECONDARY}>
            {d.cta2}
          </a>
        </Reveal>
      </HeroDrift>
    </section>
  )
}
