'use client'

import { usePathname } from 'next/navigation'

import { CopyButton } from '@/components/common/CopyButton'
import { CopyText } from '@/components/common/CopyText'
import { Clock } from '@/components/layout/Clock'
import { Reveal } from '@/components/motion/Reveal'
import { SITE_CONFIG } from '@/constants'
import { LLink as Link, useDict } from '@/i18n/client'
import { splitLocale } from '@/i18n/config'

const SOCIALS: [string, string | undefined][] = [
  ['GitHub', SITE_CONFIG.github],
  ['Instagram', SITE_CONFIG.instagram],
  ['Threads', SITE_CONFIG.threads],
]

function Discord({ className }: { className: string }) {
  const d = useDict().footer
  if (!SITE_CONFIG.discord) return null
  return (
    <CopyText
      text={SITE_CONFIG.discord}
      liveText={d.discordCopiedLive}
      className={`em inline-block ${className}`}
      done={
        <>
          Discord<span className="text-accent"> {d.discordCopied}</span>
        </>
      }
    >
      Discord<span className="text-accent"> {SITE_CONFIG.discord}</span>
    </CopyText>
  )
}

function EmailLink({ className }: { className: string }) {
  const [user, domain] = SITE_CONFIG.email.split('@')
  return (
    <a href={`mailto:${SITE_CONFIG.email}`} className={`em ${className}`}>
      {user}
      <wbr />
      <span className="text-accent">@</span>
      {domain}
    </a>
  )
}

function Email({ compact = false }: { compact?: boolean }) {
  const d = useDict().footer
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="text-text-3 font-mono text-xs">{d.orEmail}</span>
      <EmailLink
        className={`text-text-body hover:text-text font-bold ${compact ? 'text-base md:text-lg' : 'text-lg md:text-2xl'}`}
      />
      {!compact && <Copy />}
    </div>
  )
}

function Copy() {
  const d = useDict().footer
  return (
    <CopyButton
      text={SITE_CONFIG.email}
      label={d.copy}
      doneLabel={d.copied}
      liveText={d.copiedLive}
      className="min-h-9 px-4 text-sm"
    />
  )
}

function OrDiscord({ compact = false }: { compact?: boolean }) {
  const d = useDict().footer
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="text-text-3 font-mono text-xs">{d.orDiscord}</span>
      <Discord
        className={`text-text-body hover:text-text ${compact ? 'text-base md:text-lg' : 'text-lg md:text-2xl'}`}
      />
    </div>
  )
}

function Socials({ className = '' }: { className?: string }) {
  return (
    <span className={`flex gap-6 ${className}`}>
      {SOCIALS.map(([label, href]) =>
        href ? (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text transition-colors"
          >
            {label} ↗
          </a>
        ) : null
      )}
    </span>
  )
}

export function Footer() {
  const { path: pathname } = splitLocale(usePathname())
  const d = useDict().footer
  if (pathname === '/resume') return null

  if (pathname === '/' || pathname === '/hire') {
    const hire = pathname === '/hire'
    return (
      <footer id="contact" className="border-line stripes scroll-mt-(--nav-h) border-t print:hidden">
        <div className="wrap pt-18 pb-7 md:pt-30 md:pb-10">
          <Reveal>
            <p className="font-hand text-accent text-[26px] md:text-[36px]">
              {hire ? d.askHire : d.ask}
            </p>
            {hire ? (
              <>
                <Discord className="text-text mt-2 text-[44px] leading-[1.1] font-black tracking-[-0.03em] md:mt-3 md:text-[clamp(56px,6.5vw,96px)] md:tracking-[-0.04em]" />
                <div className="mt-5 md:mt-7">
                  <Email />
                </div>
              </>
            ) : (
              <>
                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-4">
                  <EmailLink className="text-text text-[clamp(26px,7.2vw,76px)] leading-[1.1] font-black tracking-[-0.03em]" />
                  <Copy />
                </div>
                <div className="mt-5 md:mt-7">
                  <OrDiscord />
                </div>
              </>
            )}
            <p className="text-text-2 mt-4 max-w-[36em] text-base leading-[1.8]">
              {hire ? d.hireNote : d.scope}
            </p>
          </Reveal>
          <div className="border-line text-text-2 mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t pt-5 font-mono text-xs md:mt-24">
            <span>
              {SITE_CONFIG.copyright}
              {!hire && (
                <>
                  {' ·'}
                  <Clock prefix="" label={d.clockLabel} />
                </>
              )}
            </span>
            <Socials />
          </div>
        </div>
      </footer>
    )
  }

  if (pathname.startsWith('/blog/')) {
    return (
      <footer className="print:hidden">
        <div className="wrap flex flex-wrap items-end justify-between gap-6 pt-8 pb-7 md:pt-10 md:pb-8">
          <div>
            <div className="text-text-3 font-mono text-xs tracking-[0.14em]">{d.talk}</div>
            <Discord className="text-text mt-2 text-[30px] font-black md:text-[44px] md:tracking-[-0.02em]" />
            <div className="mt-3">
              <Email compact />
            </div>
          </div>
          <Link
            href="/blog"
            className="text-text hover:text-accent font-mono text-[13px] transition-colors"
          >
            {d.backToBlog}
          </Link>
        </div>
      </footer>
    )
  }

  return (
    <footer className="border-line border-t print:hidden">
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pt-9 pb-7 md:pt-12 md:pb-8">
        <div>
          <div className="text-text-3 font-mono text-xs tracking-[0.14em]">{d.ask}</div>
          <EmailLink className="text-text mt-2 inline-block text-[clamp(22px,6vw,40px)] font-black tracking-[-0.02em]" />
          <div className="mt-3">
            <OrDiscord compact />
          </div>
        </div>
        <div className="text-text-3 flex flex-wrap gap-6 font-mono text-xs">
          <Socials />
          <span>{SITE_CONFIG.copyright}</span>
        </div>
      </div>
    </footer>
  )
}
