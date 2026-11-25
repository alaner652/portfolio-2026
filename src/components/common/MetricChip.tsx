import { cn } from '@/lib/utils'

interface MetricChipProps {
  children: React.ReactNode
  className?: string
}

export function MetricChip({ children, className }: MetricChipProps) {
  return (
    <span
      className={cn(
        'bg-surface rounded-chip px-1.5 py-0.5 font-mono text-[0.85em] text-[#ffb48a]',
        className
      )}
    >
      {children}
    </span>
  )
}
