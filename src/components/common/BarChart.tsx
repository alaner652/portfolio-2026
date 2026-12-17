import { cn } from '@/lib/utils'

interface Bar {
  label: string
  value: number
  display?: string
}

interface BarChartProps {
  title: string
  /** JSON array of bars, since MDX props here are strings. */
  data: string
  source: string
  /** Label of the one bar drawn in the accent color; without it every bar is accent. */
  highlight?: string
}

export function BarChart({ title, data: json, source, highlight }: BarChartProps) {
  const data = JSON.parse(json) as Bar[]
  const max = Math.max(...data.map((d) => d.value))
  return (
    <figure className="bg-surface rounded-card my-[1.6em] px-5 py-4 md:px-6">
      <div className="text-text mb-3 text-[0.95em] font-medium">{title}</div>
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2">
        {data.map((d) => {
          const on = !highlight || d.label === highlight
          return (
            <div key={d.label} className="contents" title={`${d.label}: ${d.display ?? d.value}`}>
              <span className="text-text-2 text-[0.85em] whitespace-nowrap">{d.label}</span>
              <span className="flex items-center gap-2">
                <span
                  className={cn('h-3.5 min-w-1 rounded-r', on ? 'bg-accent' : 'bg-border-strong')}
                  style={{ width: `${(d.value / max) * 82}%` }}
                />
                <span
                  className={cn(
                    'font-mono text-[0.8em] whitespace-nowrap',
                    on ? 'text-text' : 'text-text-2'
                  )}
                >
                  {d.display ?? d.value.toLocaleString()}
                </span>
              </span>
            </div>
          )
        })}
      </div>
      <figcaption className="text-text-3 mt-3 text-[0.75em]">{source}</figcaption>
    </figure>
  )
}
