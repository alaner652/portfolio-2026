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

export function burst(cx: number, cy: number, r: number, points = 12, inner = 0.55) {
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
            <rect
              key={`${i}${j}`}
              x={hx - 6}
              y={hy - 6}
              width="12"
              height="12"
              fill="#fff"
              stroke="#00a2ff"
              strokeWidth="2"
            />
          )
        )
      )}
    </g>
  )
}

export function Burst({
  x,
  y,
  r,
  fill,
  children,
}: {
  x: number
  y: number
  r: number
  fill: string
  children?: React.ReactNode
}) {
  return (
    <g>
      <polygon points={burst(x, y, r)} fill={fill} stroke="#ff2a00" strokeWidth="3" />
      {children}
    </g>
  )
}

export function HeroArt({
  hi,
  extra,
}: {
  hi: string
  extra: { good: string; like: string; easy: string }
}) {
  return (
    <svg viewBox="0 0 1200 560" className="block w-full" aria-hidden="true">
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
        <polygon
          key={`${x}${y}`}
          points={burst(x, y, r, 5, 0.42)}
          fill={fill}
          stroke="#fff"
          strokeWidth="2"
        />
      ))}
      <text
        x="600"
        y="52"
        textAnchor="middle"
        className="april-verse"
        fill="#ffe600"
        stroke="#1b00c8"
      >
        {hi}
      </text>
      <text
        x="60"
        y="190"
        className="april-l-a"
        transform="skewX(-14) rotate(-4 60 190)"
        textLength="430"
        lengthAdjust="spacingAndGlyphs"
      >
        Systems
      </text>
      <g transform="rotate(4 760 200)">
        <text
          x="500"
          y="262"
          className="april-l-b"
          fill="url(#april-fire)"
          textLength="560"
          lengthAdjust="spacingAndGlyphs"
        >
          Engineer
        </text>
        <Handles x={485} y={120} w={590} h={170} />
      </g>
      <text x="150" y="400" className="april-l-c" fontSize="170" transform="rotate(-12 150 400)">
        &amp;
      </text>
      <text
        x="330"
        y="525"
        className="april-l-d"
        fill="url(#april-bands)"
        textLength="640"
        lengthAdjust="spacingAndGlyphs"
      >
        Builder.
      </text>
      <g className="april-squish" fill="#fff">
        {[0, 1, 2].map((i) => (
          <text key={i} x="30" y={470 + i * 30} textLength="250" lengthAdjust="spacingAndGlyphs">
            {extra.good}
          </text>
        ))}
      </g>
      <Burst x={1090} y={440} r={84} fill="#ffe600">
        <text
          x="1090"
          y="468"
          textAnchor="middle"
          className="april-like"
          transform="rotate(-12 1090 440)"
        >
          {extra.like}
        </text>
      </Burst>
      <text
        x="930"
        y="110"
        className="april-easy"
        transform="skewX(-24) scale(1 .7)"
        textLength="250"
        lengthAdjust="spacingAndGlyphs"
      >
        {extra.easy}
      </text>
    </svg>
  )
}
