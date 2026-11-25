import type { ReactNode } from 'react'

import { CopyCode } from '@/components/common/CopyCode'

export function MacWindow({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <figure className="code-block bg-bg-deep border-border my-[1.6em] max-w-full overflow-hidden rounded-xl border">
      <figcaption className="text-text-3 border-line flex items-center justify-between border-b py-1.5 pr-2 pl-4 font-mono text-xs">
        <span>{title ?? 'code'}</span>
        <CopyCode />
      </figcaption>
      {children}
    </figure>
  )
}
