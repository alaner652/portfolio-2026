'use client'

import { Check } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'

import { useDict } from '@/i18n/client'

export function CopyCode() {
  const d = useDict().footer
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(t)
  }, [copied])

  async function copy(e: MouseEvent<HTMLButtonElement>) {
    const pre = e.currentTarget.closest('figure')?.querySelector('pre')
    if (!pre) return
    try {
      await navigator.clipboard.writeText(pre.innerText)
      setCopied(true)
    } catch {
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={d.copy}
      className="text-text-2 hover:text-text inline-flex min-h-9 cursor-pointer items-center gap-1 px-2.5 font-mono text-xs transition-colors"
    >
      {copied ? (
        <>
          <Check size={13} strokeWidth={2.5} className="text-accent" aria-hidden="true" />
          {d.copied}
        </>
      ) : (
        d.copy
      )}
    </button>
  )
}
