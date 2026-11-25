import SKILL_ICONS from '@/constants/skill-icons.json'

const ICON_MAP: Record<string, string> = SKILL_ICONS

export function SkillIcon({
  name,
  size = 22,
  className = '',
}: {
  name: string
  size?: number
  className?: string
}) {
  const slug = ICON_MAP[name]
  if (!slug) return null

  return (
    // eslint-disable-next-line @next/next/no-img-element -- 本地靜態 svg，不需要 next/image 的最佳化
    <img
      src={`/skill-icons/${slug}.svg`}
      alt=""
      aria-hidden
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        boxShadow: '0 0 0 1px rgba(255,255,255,0.1)',
      }}
      className={`shrink-0 ${className}`}
    />
  )
}
