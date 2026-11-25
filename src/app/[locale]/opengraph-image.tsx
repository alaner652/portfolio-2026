import { getDict } from '@/i18n/dict'
import { ogImage, ogLocale } from '@/lib/og'

export const alt = 'small R (alaner652) — portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await ogLocale(params)
  const d = getDict(locale).home
  return ogImage({
    locale,
    path: '/',
    kicker: d.hi,
    title: [d.line1, d.line2],
    accent: d.accent,
    subtitle: d.tagline,
    icons: [
      'Python',
      'TypeScript',
      'Luau',
      'Roblox Studio',
      'Rojo',
      'Next.js',
      'React',
      'FastAPI',
      'PostgreSQL',
      'Docker',
      'Linux',
      'Burp Suite',
    ],
  })
}
