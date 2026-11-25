import { readFile } from 'node:fs/promises'
import { extname, join } from 'node:path'

import { ImageResponse } from 'next/og'

import SKILL_ICONS from '@/constants/skill-icons.json'
import { DEFAULT_LOCALE, hasLocale, type Locale } from '@/i18n/config'

export const OG_SIZE = { width: 1200, height: 630 }

const C = {
  bg: '#0E1013',
  surface: '#16191D',
  line: '#23272D',
  border: '#2E3339',
  text: '#F2EFE9',
  text2: '#C4C7CD',
  text3: '#7C8189',
  accent: '#FF8648',
}

const ICON_MAP: Record<string, string> = SKILL_ICONS

const pub = (...p: string[]) => join(process.cwd(), 'public', ...p)

const MIME: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
}

export async function publicImage(path: string) {
  const buf = await readFile(pub(path.replace(/^\//, '')))
  return `data:${MIME[extname(path).toLowerCase()] ?? 'image/png'};base64,${buf.toString('base64')}`
}

export async function ogLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params
  return hasLocale(locale) ? locale : DEFAULT_LOCALE
}

export interface OgInput {
  locale: Locale
  path: string
  kicker: string
  title: string | string[]
  accent?: string
  subtitle?: string
  image?: { src: string; shape: 'wide' | 'square' }
  stack?: string[]
  icons?: string[]
  tags?: string[]
}

export async function ogImage(o: OgInput) {
  const [black, regular, caveat] = await Promise.all([
    readFile(pub('fonts', 'NotoSansTC-Black.ttf')),
    readFile(pub('fonts', 'NotoSansTC-Regular.ttf')),
    readFile(pub('fonts', 'Caveat-Bold.woff')),
  ])
  const icons = (o.icons ?? [])
    .filter((n, i, all) => ICON_MAP[n] && all.findIndex((m) => ICON_MAP[m] === ICON_MAP[n]) === i)
    .slice(0, 12)
  const lines = Array.isArray(o.title) ? o.title : [o.title]
  const [image, stack, iconSrc] = await Promise.all([
    o.image ? publicImage(o.image.src) : null,
    Promise.all((o.stack ?? []).slice(0, 3).map(publicImage)),
    Promise.all(icons.map((n) => publicImage(`/skill-icons/${ICON_MAP[n]}.svg`))),
  ])
  const hasVisual = Boolean(image) || stack.length > 0
  const textWidth = stack.length ? 560 : hasVisual ? 600 : 1040
  const units = (t: string) =>
    [...t].reduce(
      (n, ch) => n + (/[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/.test(ch) ? 1 : 0.56),
      0
    )
  const fit = (u: number) => Math.floor((textWidth * 0.96) / u)
  const widest = Math.max(...lines.map(units))
  const oneLine = fit(widest)
  const titleSize = Math.max(
    44,
    Math.min(96, Array.isArray(o.title) || oneLine >= 56 ? oneLine : fit(widest / 2))
  )
  const tags: string[] = []
  let used = 0
  for (const t of o.tags ?? []) {
    const w = units(t) * 22 + 28
    if (used + w > 1000) break
    tags.push(t)
    used += w
  }

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: C.bg,
        color: C.text,
        fontFamily: 'Regular',
        padding: '52px 64px 0 72px',
        position: 'relative',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', fontFamily: 'Caveat', fontSize: 52, lineHeight: 1 }}>
          small<span style={{ color: C.accent, marginLeft: 12 }}>R</span>
        </div>
        <div style={{ display: 'flex', color: C.text3, fontSize: 22, letterSpacing: '0.02em' }}>
          alaner652.com
          <span style={{ color: C.text2 }}>{o.path === '/' ? '' : o.path}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flex: 1, alignItems: 'center', position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: textWidth }}>
          <div style={{ display: 'flex', color: C.accent, fontSize: 24, letterSpacing: '0.06em' }}>
            {o.kicker}
          </div>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Black',
              fontSize: titleSize,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              marginTop: 18,
              flexDirection: 'column',
            }}
          >
            {lines.map((l) => {
              const at = o.accent ? l.indexOf(o.accent) : -1
              if (at < 0) return <span key={l}>{l}</span>
              return (
                <span key={l} style={{ display: 'flex', whiteSpace: 'pre' }}>
                  {l.slice(0, at)}
                  <span style={{ color: C.accent }}>{o.accent}</span>
                  {l.slice(at + (o.accent?.length ?? 0))}
                </span>
              )
            })}
          </div>
          {o.subtitle && (
            <div
              style={{
                display: 'flex',
                color: C.text2,
                fontSize: 26,
                lineHeight: 1.55,
                marginTop: 22,
                lineClamp: 2,
              }}
            >
              {o.subtitle}
            </div>
          )}
        </div>

        {image && o.image && (
          <div
            style={{
              display: 'flex',
              marginLeft: 'auto',
              width: o.image.shape === 'square' ? 360 : 440,
              height: o.image.shape === 'square' ? 360 : 248,
              borderRadius: 14,
              border: `1px solid ${C.border}`,
              overflow: 'hidden',
              boxShadow: '0 24px 48px rgba(0,0,0,0.55)',
            }}
          >
            <img
              src={image}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
            />
          </div>
        )}

        {stack.length > 0 && (
          <div
            style={{
              display: 'flex',
              position: 'relative',
              marginLeft: 'auto',
              width: 450,
              height: 360,
            }}
          >
            {stack.map((src, i) => (
              <div
                key={src.slice(-24)}
                style={{
                  display: 'flex',
                  position: 'absolute',
                  left: [0, 50, 20][i],
                  top: [0, 110, 220][i],
                  width: 400,
                  height: 188,
                  borderRadius: 10,
                  border: `1px solid ${C.border}`,
                  overflow: 'hidden',
                  transform: `rotate(${[-3, 2.5, -1.5][i]}deg)`,
                  boxShadow: '0 18px 36px rgba(0,0,0,0.55)',
                }}
              >
                <img
                  src={src}
                  alt=""
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top',
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          height: 96,
          borderTop: `1px solid ${C.line}`,
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -1,
            left: 0,
            width: 72,
            height: 3,
            background: C.accent,
            display: 'flex',
          }}
        />
        {iconSrc.length > 0 ? (
          <div style={{ display: 'flex', gap: 14 }}>
            {iconSrc.map((src, i) => (
              <img
                key={icons[i]}
                src={src}
                alt=""
                width={44}
                height={44}
                style={{ borderRadius: 10 }}
              />
            ))}
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 28, color: C.text3, fontSize: 22 }}>
            {tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        )}
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Black', data: black, style: 'normal', weight: 900 },
        { name: 'Regular', data: regular, style: 'normal', weight: 400 },
        { name: 'Caveat', data: caveat, style: 'normal', weight: 700 },
      ],
    }
  )
}
