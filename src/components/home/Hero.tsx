import Image from 'next/image'

import { HeroArt } from '@/components/april/HeroArt'
import { LLink as Link } from '@/i18n/client'
import { getLocale, t } from '@/i18n/server'
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from '@/lib/button'

const EXTRA = {
  zh: { good: '‹‹‹ 粉可靠 ›››', like: '讚', easy: '很ㄅㄧㄤˋ' },
  en: { good: '‹‹‹ SO RELIABLE ›››', like: 'WOW', easy: 'it actually ships' },
}

export function Hero() {
  const d = t().home
  return (
    <section className="april-hero relative overflow-hidden" data-nav-overlay="">
      <div className="wrap relative pt-4 pb-10 md:pb-14">
        <h1 className="sr-only">{d.line1 + ' ' + d.line2}</h1>
        <HeroArt hi={d.hi} extra={EXTRA[getLocale()]} />
        <div className="mt-4 flex items-center justify-center gap-3 md:gap-6">
          <Image
            src="/april/cut-rose-1.png"
            alt=""
            width={219}
            height={211}
            className="april-bob april-cut w-16 shrink-0 md:w-32"
          />
          <p className="april-box max-w-[34em] text-center text-base leading-[1.8] md:text-xl">
            {d.tagline}
          </p>
          <Image
            src="/april/cut-rose-2.png"
            alt=""
            width={241}
            height={252}
            className="april-bob april-cut w-16 shrink-0 [animation-delay:.5s] md:w-32"
          />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link href="/projects" className={BUTTON_PRIMARY}>
            {d.cta}
          </Link>
          <a href="#contact" className={BUTTON_SECONDARY}>
            {d.cta2}
          </a>
        </div>
      </div>
    </section>
  )
}
