import type { ReactNode } from 'react'

const LABELS = { zh: ['選了', '沒選'], en: ['Chose', 'Over'] } as const
export function Decision({
  chose,
  over,
  lang = 'zh',
  children,
}: {
  chose: string
  over?: string
  lang?: 'zh' | 'en'
  children: ReactNode
}) {
  const labels = LABELS[lang] ?? LABELS.zh
  return (
    <div className="decision border-line my-[1.6em] grid gap-x-5 border-t pt-[1.2em] first:mt-0 first:border-t-0 first:pt-0 sm:grid-cols-[4.2em_minmax(0,1fr)]">
      <div className="text-accent font-mono text-[0.75em] leading-[2.4]">{labels[0]}</div>
      <div className="text-text text-[1.08em] leading-[1.6] font-black">{chose}</div>
      {over && (
        <>
          <div className="text-text-3 mt-1 font-mono text-[0.75em] leading-[2.2] sm:mt-0.5">
            {labels[1]}
          </div>
          <div className="text-text-2 text-[0.92em] leading-[1.9]">{over}</div>
        </>
      )}
      <div className="decision-body mt-[0.6em] sm:col-start-2 [&>p:last-child]:mb-0">{children}</div>
    </div>
  )
}
