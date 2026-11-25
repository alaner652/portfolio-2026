'use client'

import { motion } from 'motion/react'

import { tr } from '@/lib/motion'

export function Pop({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <motion.span
      className={className}
      style={{ display: 'inline-block', transformOrigin: 'left bottom' }}
      variants={{
        hidden: { scale: 0 },
        show: { scale: 1, transition: { ...tr.pop, delay: 0.15 } },
      }}
    >
      {children}
    </motion.span>
  )
}
