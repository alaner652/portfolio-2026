'use client'

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'

import { dur, ease, rise, stagger as st, viewport } from '@/lib/motion'

type Props = HTMLMotionProps<'div'> & {
  delay?: number
  stagger?: number
  small?: boolean
  load?: boolean
  as?: 'div' | 'section' | 'ul' | 'ol' | 'li' | 'article' | 'header' | 'p' | 'span'
}

export function Reveal({ delay = 0, stagger, small, load, as = 'div', children, ...rest }: Props) {
  const Tag = motion[as] as typeof motion.div
  const y = small ? rise.sm : rise.md
  const parent = stagger !== undefined
  const reduce = useReducedMotion()
  return (
    <Tag
      initial={reduce ? false : 'hidden'}
      {...(load ? { animate: 'show' } : { whileInView: 'show', viewport })}
      variants={
        parent
          ? { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }
          : {
              hidden: { opacity: 0, y },
              show: { opacity: 1, y: 0, transition: { duration: dur.slow, ease: ease.out, delay } },
            }
      }
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function RevealItem({
  small,
  as = 'div',
  children,
  ...rest
}: Omit<Props, 'delay' | 'stagger' | 'load'>) {
  const Tag = motion[as] as typeof motion.div
  const y = small ? rise.sm : rise.md
  return (
    <Tag
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: dur.slow, ease: ease.out } },
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export const itemStagger = st.item
