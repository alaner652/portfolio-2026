import type { Transition } from 'motion/react'

export const ease = {
  out: [0.2, 0.7, 0.1, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
}

export const dur = {
  fast: 0.18,
  base: 0.32,
  slow: 0.7,
  hero: 0.8,
}

export const stagger = {
  char: 0.045,
  item: 0.08,
}

export const rise = { sm: 14, md: 28 }

export const viewport = { once: true, amount: 0.2 } as const

export const tr = {
  fast: { duration: dur.fast, ease: ease.out } satisfies Transition,
  base: { duration: dur.base, ease: ease.out } satisfies Transition,
  slow: { duration: dur.slow, ease: ease.out } satisfies Transition,
  pop: { type: 'spring', stiffness: 400, damping: 18 } satisfies Transition,
}

export function charTokens(text: string): string[] {
  return text.match(/[A-Za-z0-9'’.,!?;:-]+\s*|\s+|.[，。、！？；：」』）》〉…—]*/gu) ?? []
}

export function charsEnd(text: string, delay = 0) {
  return delay + charTokens(text).length * stagger.char
}
