import { getLocale } from '@/i18n/server'

const COPY = {
  zh: { a: '我已經', b: '完全', c: '學會了', d: '設計', verse: '滾滾長江東逝水', top: '上輩子殺人如麻 ★ 這輩子寫程式', like: '讚', easy: '就是那麼簡單' },
  en: { a: 'I HAVE', b: 'FULLY', c: 'LEARNED', d: 'DESIGN', verse: 'The great river rolls east', top: 'Past life: villain ★ This life: engineer', like: 'WOW', easy: 'it is that easy' },
}
const BANDS = ['#ff2a00', '#ff9d00', '#ffe600', '#2bdc00', '#00c8ff', '#3a3aff']
const WAVES = Array.from({ length: 14 }, (_, i) => i)
const STARS = [
  [70, 70, 34, '#ff00c8'],
  [150, 120, 20, '#ffe600'],
  [1120, 90, 40, '#00e5ff'],
  [1050, 160, 22, '#ff2a00'],
  [90, 440, 26, '#2bdc00'],
  [1140, 430, 30, '#ffe600'],
] as const

function burst(cx: number, cy: number, r: number, points = 12, inner = 0.55) {
  return Array.from({ length: points * 2 }, (_, i) => {
    const a = (Math.PI * i) / points
    const d = i % 2 ? r * inner : r
    return `${(cx + Math.sin(a) * d).toFixed(1)},${(cy - Math.cos(a) * d).toFixed(1)}`
  }).join(' ')
}

export function Handles({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const xs = [x, x + w / 2, x + w]
  const ys = [y, y + h / 2, y + h]
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#00a2ff" strokeWidth="2" />
      <path d={`M${x + w / 2} ${y} v-26`} stroke="#00a2ff" strokeWidth="2" />
      <circle cx={x + w / 2} cy={y - 30} r="7" fill="#fff" stroke="#00a2ff" strokeWidth="2" />
      {xs.flatMap((hx, i) =>
        ys.map((hy, j) =>
          i === 1 && j === 1 ? null : (
            <rect key={`${i}${j}`} x={hx - 6} y={hy - 6} width="12" height="12" fill="#fff" stroke="#00a2ff" strokeWidth="2" />
          )
        )
      )}
    </g>
  )
}

export function Burst({ x, y, r, fill, children }: { x: number; y: number; r: number; fill: string; children?: React.ReactNode }) {
  return (
    <g>
      <polygon points={burst(x, y, r)} fill={fill} stroke="#ff2a00" strokeWidth="3" />
      {children}
    </g>
  )
}

export function Learned() {
  const c = COPY[getLocale()]
  return (
    <section aria-hidden="true" className="april-learned">
      <svg viewBox="0 0 1200 560" className="block w-full">
        <defs>
          <linearGradient id="april-bands" x1="0" y1="0" x2="0" y2="1">
            {BANDS.map((b, i) => (
              <stop key={b} offset={i / (BANDS.length - 1)} stopColor={b} />
            ))}
          </linearGradient>
          <linearGradient id="april-fire" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe600" />
            <stop offset="1" stopColor="#ff2a00" />
          </linearGradient>
          <radialGradient id="april-face" cx=".35" cy=".3">
            <stop offset="0" stopColor="#fff7a8" />
            <stop offset="1" stopColor="#f0a800" />
          </radialGradient>
        </defs>
        {WAVES.map((i) => (
          <path
            key={i}
            d={`M-20 ${120 + i * 9} C 260 ${-80 + i * 26}, 520 ${520 - i * 22}, 820 ${250 + i * 6} S 1120 ${60 + i * 18}, 1220 ${330 - i * 8}`}
            fill="none"
            stroke={`hsl(${i * 26} 100% 55%)`}
            strokeWidth="1.5"
            opacity=".8"
          />
        ))}
        {STARS.map(([x, y, r, fill]) => (
          <polygon key={`${x}${y}`} points={burst(x, y, r, 5, 0.42)} fill={fill} stroke="#fff" strokeWidth="2" />
        ))}
        <text x="600" y="48" textAnchor="middle" className="april-verse" fill="#ffe600" stroke="#1b00c8">
          {c.top}
        </text>
        <text x="70" y="170" className="april-l-a" transform="skewX(-14) rotate(-4 70 170)">
          {c.a}
        </text>
        <g transform="rotate(5 640 190)">
          <text x="470" y="250" className="april-l-b" fill="url(#april-fire)">
            {c.b}
          </text>
          <Handles x={455} y={100} w={390} h={180} />
        </g>
        <text x="110" y="330" className="april-l-c">
          {[...c.c].map((ch, i) => (
            <tspan key={i} fontSize={76 + ((i * 37) % 44)} dy={i % 2 ? -18 : 14} rotate={i % 2 ? -8 : 10}>
              {ch}
            </tspan>
          ))}
        </text>
        <text x="330" y="520" className="april-l-d" fill="url(#april-bands)" textLength="560" lengthAdjust="spacingAndGlyphs">
          {c.d}
        </text>
        <g className="april-serif" fill="#fff">
          <text x="900" y="300">DESIGN!</text>
          <text x="930" y="350">GOOD!</text>
        </g>
        <g className="april-squish" fill="#fff">
          {[0, 1, 2, 3, 4].map((i) => (
            <text key={i} x="40" y={400 + i * 30} textLength="230" lengthAdjust="spacingAndGlyphs">
              ‹‹‹ SO GOOD ›››
            </text>
          ))}
        </g>
        <Burst x={1040} y={440} r={86} fill="#ffe600">
          <text x="1040" y="468" textAnchor="middle" className="april-like" transform="rotate(-12 1040 440)">
            {c.like}
          </text>
        </Burst>
        <text x="1010" y="230" className="april-omg" transform="rotate(14 1010 230)">
          OMG!
        </text>
        <g transform="translate(250 430) rotate(-10)">
          <circle r="62" fill="url(#april-face)" stroke="#8a5a00" strokeWidth="3" />
          <path d="M-52 -22 h104 v14 q-12 26 -40 4 h-24 q-28 22 -40 -4Z" fill="#111" />
          <path d="M-34 22 q34 34 68 0 q-34 12 -68 0Z" fill="#fff" stroke="#8a5a00" strokeWidth="3" />
        </g>
        <text x="880" y="545" textAnchor="middle" className="april-verse" fill="#111" stroke="#fff">
          {c.verse}
        </text>
        <text x="900" y="120" className="april-easy" transform="skewX(-24) scale(1 .7)" textLength="250" lengthAdjust="spacingAndGlyphs">
          {c.easy}
        </text>
      </svg>
    </section>
  )
}
