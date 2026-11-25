import type { ReactNode } from 'react'

export function Card({ children }: { children: ReactNode }) {
  return (
    <aside className="mdx-card bg-surface border-accent my-[1.6em] rounded-r-sm border-l-2 px-5 py-4 text-[0.95em] md:px-6">
      {children}
    </aside>
  )
}
