'use client'

import { type ReactNode, useEffect, useState } from 'react'

interface CopyTextProps {
  text: string
  children: ReactNode
  done: ReactNode
  liveText: string
  className?: string
}

/** A button that looks like whatever its className says and copies `text` when pressed. */
export function CopyText({ text, children, done, liveText, className }: CopyTextProps) {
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
      <button type="button" onClick={copy} className={`cursor-pointer text-left ${className ?? ''}`}>
        {copied ? done : children}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? liveText : ''}
      </span>
    </>
  )
}
