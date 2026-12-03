import { burst } from '@/components/april/HeroArt'

const WAVES = Array.from({ length: 12 }, (_, i) => i)
const STARS = [
  [60, 150, 26, '#ff00c8'],
  [1150, 120, 34, '#00e5ff'],
  [1010, 60, 16, '#ffe600'],
  [140, 420, 20, '#2bdc00'],
  [1120, 470, 24, '#ff2a00'],
] as const

export function PageArt({ word, shout }: { word: string; shout: string }) {
  return (
    <div className="april-page-art print:hidden" aria-hidden="true">
      <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMin slice" className="size-full">
        {WAVES.map((i) => (
          <path
            key={i}
            d={`M-20 ${420 - i * 10} C 300 ${80 + i * 30}, 620 ${560 - i * 26}, 900 ${200 + i * 8} S 1160 ${90 + i * 16}, 1220 ${300 - i * 6}`}
            fill="none"
            stroke={`hsl(${i * 30} 100% 50%)`}
            strokeWidth="1.5"
          />
        ))}
        {STARS.map(([x, y, r, fill]) => (
          <polygon
            key={`${x}${y}`}
            points={burst(x, y, r, 5, 0.42)}
            fill={fill}
            stroke="#fff"
            strokeWidth="2"
          />
        ))}
        <polygon points={burst(1060, 300, 78)} fill="#ffe600" stroke="#ff2a00" strokeWidth="3" />
        <text
          x="1060"
          y="322"
          textAnchor="middle"
          className="april-like"
          transform="rotate(-12 1060 300)"
          textLength={word.length > 2 ? 118 : undefined}
          lengthAdjust="spacingAndGlyphs"
        >
          {word}
        </text>
        <text
          x="560"
          y="215"
          className="april-easy"
          transform="skewX(-24) scale(1 .7)"
          textLength="230"
          lengthAdjust="spacingAndGlyphs"
        >
          {shout}
        </text>
      </svg>
    </div>
  )
}
