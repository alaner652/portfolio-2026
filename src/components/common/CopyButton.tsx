'use client'

import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'

interface CopyButtonProps {
  text: string
  label?: string
  doneLabel?: string
  liveText?: string
  className?: string
}

export function CopyButton({
  text,
  label = '複製',
  doneLabel = '已複製',
  liveText = '信箱已複製',
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(t)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={cn(
          'inline-flex min-h-13 cursor-pointer items-center justify-center rounded-full border px-6 text-base font-medium transition-[transform,color,background-color,border-color] duration-180 active:scale-[0.97]',
          copied
            ? 'border-accent bg-accent text-on-accent'
            : 'border-border-strong text-text hover:border-text transition-colors',
          className
        )}
      >
        {copied ? (
          <span className="inline-flex items-center gap-1.5">
            <Check size={18} strokeWidth={2.25} aria-hidden="true" />
            {doneLabel}
          </span>
        ) : (
          label
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? liveText : ''}
      </span>
    </>
  )
}
