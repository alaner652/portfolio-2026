'use client'

import { useState } from 'react'

interface Point {
  /** 'YYYY-MM' */
  date: string
  value: number
}

interface StepChartProps {
  title: string
  /** JSON array of points, since MDX props here are strings. */
  data: string
  /** Last month shown, 'YYYY-MM'; the final value is held until then. */
  end: string
  unit: string
  source: string
}

const W = 640
const H = 200

function months(date: string) {
  const [y, m] = date.split('-').map(Number)
  return y * 12 + m - 1
}

export function StepChart({ title, data: json, end, unit, source }: StepChartProps) {
  const [hover, setHover] = useState<number | null>(null)
  const data = JSON.parse(json) as Point[]
  const t0 = months(data[0].date)
  const t1 = months(end)
  const max = Math.ceil(Math.max(...data.map((d) => d.value)))
  const x = (t: number) => ((t - t0) / (t1 - t0)) * W
  const y = (v: number) => H - (v / max) * H

  let path = `M0,${y(data[0].value)}`
  for (const d of data.slice(1)) path += ` H${x(months(d.date))} V${y(d.value)}`
  path += ` H${W}`

  const years: number[] = []
  for (let yr = Math.ceil(t0 / 12); yr * 12 <= t1; yr++) years.push(yr)

  const at = (t: number) => data.filter((d) => months(d.date) <= t).at(-1) ?? data[0]
  const label = (t: number) => `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`

  return (
    <figure className="bg-surface rounded-card my-[1.6em] px-5 py-4 md:px-6">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <span className="text-text text-[0.95em] font-medium">{title}</span>
        <span className="text-text-2 font-mono text-[0.8em]">
          {hover === null ? '' : `${label(hover)} · ${at(hover).value.toFixed(2)}${unit}`}
        </span>
      </div>
      <div className="relative pb-5 pl-7">
        <div className="relative">
          {[0, max / 2, max].map((v) => (
            <span
              key={v}
              className="text-text-3 absolute -left-7 -translate-y-1/2 font-mono text-[0.7em]"
              style={{ top: `${(y(v) / H) * 100}%` }}
            >
              {v}
              {unit}
            </span>
          ))}
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="block h-44 w-full overflow-visible"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect()
              const t = Math.round(t0 + ((e.clientX - r.left) / r.width) * (t1 - t0))
              setHover(Math.min(t1, Math.max(t0, t)))
            }}
            onPointerLeave={() => setHover(null)}
            role="img"
            aria-label={`${title}: ${data.map((d) => `${d.date} ${d.value}${unit}`).join(', ')}`}
          >
            {[max / 2, max].map((v) => (
              <line
                key={v}
                x1={0}
                x2={W}
                y1={y(v)}
                y2={y(v)}
                stroke="var(--color-line)"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <line
              x1={0}
              x2={W}
              y1={H}
              y2={H}
              stroke="var(--color-border-strong)"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={path}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
            />
            {hover !== null && (
              <line
                x1={x(hover)}
                x2={x(hover)}
                y1={0}
                y2={H}
                stroke="var(--color-text-3)"
                strokeDasharray="3 3"
                vectorEffect="non-scaling-stroke"
              />
            )}
          </svg>
        </div>
        {years.map((yr) => (
          <span
            key={yr}
            className="text-text-3 absolute bottom-0 -translate-x-1/2 font-mono text-[0.7em]"
            style={{ left: `calc(1.75rem + (100% - 1.75rem) * ${x(yr * 12) / W})` }}
          >
            {yr}
          </span>
        ))}
      </div>
      <figcaption className="text-text-3 mt-2 text-[0.75em]">{source}</figcaption>
    </figure>
  )
}
