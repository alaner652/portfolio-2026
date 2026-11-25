'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useState } from 'react'

export function HeroDrift({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const { scrollY } = useScroll()
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const sync = () => setDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  const y = useTransform(scrollY, [0, 700], [0, 210])
  const opacity = useTransform(scrollY, [0, 700], [1, 0])
  return (
    <motion.div className={className} style={desktop ? { y, opacity } : undefined}>
      {children}
    </motion.div>
  )
}
