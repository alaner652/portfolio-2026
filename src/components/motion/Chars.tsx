'use client'

import { motion, useReducedMotion } from 'motion/react'

import { charTokens, dur, ease, stagger } from '@/lib/motion'

interface Props {
  text: string
  accent?: string
  delay?: number
  className?: string
}

export function Chars({ text, accent, delay = 0, className }: Props) {
  const tokens = charTokens(text)
  const reduce = useReducedMotion()
  const start = accent ? text.indexOf(accent) : -1
  const end = accent && start >= 0 ? start + accent.length : -1

  const units: { from: number; text: string; index: number }[] = []
  let from = 0
  tokens.forEach((tok, i) => {
    const inAccent = start >= 0 && from < end && from + tok.trimEnd().length > start
    const prev = units[units.length - 1]
    const prevInAccent =
      prev && start >= 0 && prev.from < end && prev.from + prev.text.length > start
    if (inAccent && prevInAccent && !/\s$/.test(prev.text)) prev.text += tok
    else units.push({ from, text: tok, index: i })
    from += tok.length
  })

  return (
    <span
      className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className ?? ''}`}
      aria-hidden="true"
    >
      {units.map((u) => {
        const word = u.text.trimEnd()
        const space = u.text.length > word.length
        return (
          <span key={u.from}>
            <motion.span
              className="inline-block"
              initial={reduce ? false : { y: '105%' }}
              animate={{ y: 0 }}
              transition={{
                duration: dur.hero,
                ease: ease.out,
                delay: delay + u.index * stagger.char,
              }}
            >
              {[...word].map((ch, k) =>
                u.from + k >= start && u.from + k < end ? (
                  <span key={k} className="text-accent">
                    {ch}
                  </span>
                ) : (
                  ch
                )
              )}
            </motion.span>
            {space && ' '}
          </span>
        )
      })}
    </span>
  )
}
