import { Duck, Rose, Sticker, Thinker } from '@/components/april/Art'
import { Burst, Handles } from '@/components/april/Learned'
import { LLink as Link } from '@/i18n/client'
import { getLocale, t } from '@/i18n/server'
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from '@/lib/button'

const COPY = {
  zh: {
    title: '工程的程是程式的程',
    by: '報告人：small R',
    sub: 'Systems Engineer & Builder 可靠度改良研究與樣品實作',
    like: '讚',
  },
  en: {
    title: 'Systems Engineer & Builder',
    by: 'Presented by: small R',
    sub: 'A Study on Making Things Work, with Working Samples',
    like: 'WOW',
  },
}
const SPARKS = [
  'left-[58%] top-[8%]',
  'left-[92%] top-[26%] [animation-delay:.4s]',
  'left-[84%] top-[44%] [animation-delay:.9s]',
  'left-[6%] top-[52%] [animation-delay:.6s]',
  'left-[70%] top-[62%] [animation-delay:1.2s]',
]

export function Hero() {
  const d = t().home
  const c = COPY[getLocale()]
  return (
    <section className="relative overflow-hidden" data-nav-overlay="">
      <Sticker className="absolute top-(--nav-h) left-0 w-16 md:w-28" />
      {SPARKS.map((pos) => (
        <span key={pos} aria-hidden="true" className={`april-spark absolute ${pos}`}>
          ✦
        </span>
      ))}
      <div className="wrap relative pt-6 pb-10 md:pt-10 md:pb-14">
        <h1 className="sr-only">{d.line1 + ' ' + d.line2}</h1>
        <svg viewBox="0 0 1200 470" className="block w-full" aria-hidden="true">
          <defs>
            <path id="april-arc" d="M90 330 Q600 20 1110 330" />
            <path id="april-sub" d="M150 450 Q600 350 1050 450" />
            <linearGradient id="april-title-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff1a00" />
              <stop offset=".45" stopColor="#ff7a00" />
              <stop offset=".7" stopColor="#ffe600" />
              <stop offset="1" stopColor="#00d0ff" />
            </linearGradient>
          </defs>
          <text className="april-title" fill="url(#april-title-fill)" textAnchor="middle" textLength="1010" lengthAdjust="spacingAndGlyphs">
            <textPath href="#april-arc" startOffset="50%">
              {c.title}
            </textPath>
          </text>
          <text className="april-by" x="600" y="330" textAnchor="middle">
            {c.by}
          </text>
          <Handles x={360} y={290} w={480} h={56} />
          <Burst x={1090} y={90} r={80} fill="#ffe600">
            <text x="1090" y="116" textAnchor="middle" className="april-like" transform="rotate(12 1090 90)">
              {c.like}
            </text>
          </Burst>
          <text x="60" y="440" className="april-omg" transform="rotate(-16 60 440)">
            OMG!
          </text>
          <text className="april-sub" textAnchor="middle" textLength="880" lengthAdjust="spacingAndGlyphs">
            <textPath href="#april-sub" startOffset="50%">
              {c.sub}
            </textPath>
          </text>
        </svg>
        <div className="mt-2 flex items-end justify-between gap-2">
          <Thinker className="april-bob w-[22%] max-w-52 shrink-0" />
          <div className="flex min-w-0 flex-1 justify-center">
            {[0, 1, 2, 3, 4].map((i) => (
              <Rose key={i} className={`-mx-[3%] w-[26%] max-w-40 ${i === 2 ? 'z-10 scale-125' : ''}`} />
            ))}
          </div>
          <Duck className="april-bob w-[24%] max-w-56 shrink-0 [animation-delay:.5s]" />
        </div>
        <p className="april-box mx-auto mt-8 max-w-[34em] text-center text-base leading-[1.8] md:text-xl">
          {d.tagline}
        </p>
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
