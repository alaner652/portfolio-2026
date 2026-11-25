import { SkillIcon } from '@/components/common/SkillIcon'
import SKILL_ICONS from '@/constants/skill-icons.json'
import { cn } from '@/lib/utils'

const ICON_MAP: Record<string, string> = SKILL_ICONS

export function TechList({
  items,
  size = 16,
  className,
}: {
  items: string[]
  size?: number
  className?: string
}) {
  const sorted = [...items.filter((x) => ICON_MAP[x]), ...items.filter((x) => !ICON_MAP[x])]
  return (
    <span className={cn('inline-flex flex-wrap items-center gap-x-3 gap-y-1.5', className)}>
      {sorted.map((name) => (
        <span key={name} className="inline-flex items-center gap-1.5">
          <SkillIcon name={name} size={size} />
          {name}
        </span>
      ))}
    </span>
  )
}
