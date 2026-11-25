import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'


import { SkillIcon } from '@/components/common/SkillIcon'
import { ContributionSnake } from '@/components/home/ContributionSnake'
import { Reveal, RevealItem, itemStagger } from '@/components/motion/Reveal'
import { RIDING_PHOTOS, SITE_CONFIG, SKILLS } from '@/constants'
import SKILL_ICONS from '@/constants/skill-icons.json'
import { LLink as Link } from '@/i18n/client'
import { t } from '@/i18n/server'
import { type Contributions, getContributions } from '@/lib/github'

const TILE =
  'group/tile bg-surface border-line rounded-card hover:border-border-strong relative flex flex-col overflow-hidden border p-6 transition-colors'

function PhotoTile() {
  const d = t().home
  const photo = RIDING_PHOTOS[4]
  return (
    <Link href="/about#offduty" className={`${TILE} min-h-64 bg-transparent md:col-span-7`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 768px) 620px, 100vw"
        className="object-cover object-[50%_18%]"
      />
      <span
        className="absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-black/10"
        aria-hidden="true"
      />
      <div className="relative mt-auto text-white">
        <h2 className="text-[28px] font-black tracking-[-0.02em]">{d.offDuty}</h2>
      </div>
      <ArrowUpRight
        size={20}
        strokeWidth={1.5}
        className="absolute right-6 bottom-6 flex size-11 items-center justify-center rounded-full border border-white/60 p-2.5 text-white group-hover/tile:border-white group-hover/tile:bg-white/15 transition-colors"
        aria-hidden
      />
    </Link>
  )
}

const ICON_MAP: Record<string, string> = SKILL_ICONS
const LOGO_SKILLS = SKILLS.flatMap((g) => g.items).filter(
  (name, i, all) => ICON_MAP[name] && all.findIndex((n) => ICON_MAP[n] === ICON_MAP[name]) === i
)

function LogoRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div
      className={reverse ? 'marquee marquee-reverse flex w-max gap-3' : 'marquee flex w-max gap-3'}
    >
      {[...items, ...items].map((name, i) => (
        <SkillIcon key={`${name}-${i}`} name={name} size={40} />
      ))}
    </div>
  )
}

function SkillsTile() {
  const d = t().home
  const half = Math.ceil(LOGO_SKILLS.length / 2)
  return (
    <Link href="/about#skills" className={`${TILE} md:col-span-5`}>
      <h2 className="group-hover/tile:text-accent text-[28px] font-black tracking-[-0.02em] transition-colors">
        {d.skills}
      </h2>
      <div
        className="-mx-6 mt-6 mb-10 space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
        aria-hidden="true"
      >
        <LogoRow items={LOGO_SKILLS.slice(0, half)} />
        <LogoRow items={LOGO_SKILLS.slice(half)} reverse />
      </div>
      <ArrowRight
        size={22}
        strokeWidth={1.5}
        className="text-text-2 group-hover/tile:text-accent absolute right-6 bottom-6 transition-colors"
        aria-hidden
      />
    </Link>
  )
}

function GithubTile({ data }: { data: Contributions | null }) {
  const d = t().home
  const pad = data ? new Date(data.days[0].date).getUTCDay() : 0

  return (
    <Link
      href={SITE_CONFIG.github}
      target="_blank"
      rel="noopener noreferrer"
      className={`${TILE} md:col-span-12`}
    >
      {data ? (
        <div className="flex flex-1 items-center">
          <ContributionSnake days={data.days} pad={pad} />
        </div>
      ) : (
        <h2 className="group-hover/tile:text-accent text-[28px] font-black tracking-[-0.02em] transition-colors">
          GitHub
        </h2>
      )}
      <div className="text-text-3 text-2xs mt-5 flex items-center font-mono tracking-[0.18em] uppercase">
        GitHub
        {data && (
          <span className="ml-3 tracking-[0.04em] normal-case">
            {d.contributions(data.total.toLocaleString('en-US'))}
          </span>
        )}
        <ArrowUpRight
          size={22}
          strokeWidth={1.5}
          className="text-text-2 group-hover/tile:text-accent ml-auto transition-colors"
          aria-hidden
        />
      </div>
    </Link>
  )
}

export async function Bento() {
  const contributions = await getContributions()

  return (
    <nav aria-label={t().home.bentoLabel} className="wrap pt-22 md:pt-36">
      <Reveal
        stagger={itemStagger}
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-4 sm:gap-5 md:auto-rows-[minmax(11rem,auto)] md:grid-cols-12"
      >
        <RevealItem className="contents">
          <PhotoTile />
        </RevealItem>
        <RevealItem className="contents">
          <SkillsTile />
        </RevealItem>
        <RevealItem className="contents">
          <GithubTile data={contributions} />
        </RevealItem>
      </Reveal>
    </nav>
  )
}
