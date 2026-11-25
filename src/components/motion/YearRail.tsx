'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

import { dur, ease } from '@/lib/motion'

export function YearRail({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 40%'] })
  return (
    <ol ref={ref} className="relative">
      <motion.span
        aria-hidden="true"
        className="bg-accent absolute top-0 bottom-0 -left-6 hidden w-0.5 origin-top md:block"
        style={{ scaleY: scrollYProgress }}
      />
      {children}
    </ol>
  )
}

export function YearSpot({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 15%'] })
  const stroke = useTransform(
    scrollYProgress,
    [0, 0.35, 0.5, 0.65, 1],
    [
      'var(--color-border-strong)',
      'var(--color-border-strong)',
      'var(--color-text)',
      'var(--color-border-strong)',
      'var(--color-border-strong)',
    ]
  )
  const scale = useTransform(scrollYProgress, [0, 0.35, 0.5, 0.65, 1], [1, 1, 1.04, 1, 1])
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ WebkitTextStrokeColor: stroke, scale, transformOrigin: 'left bottom' }}
      transition={{ duration: dur.base, ease: ease.out }}
      aria-hidden="true"
    >
      {children}
    </motion.div>
  )
}
