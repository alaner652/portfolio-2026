export function Window({
  title,
  className = '',
  children,
}: {
  title: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`xp-window ${className}`}>
      <div className="xp-title">
        <span className="min-w-0 flex-1 truncate">{title}</span>
        <span aria-hidden="true" className="xp-buttons">
          <i>_</i>
          <i>□</i>
          <i className="xp-close">×</i>
        </span>
      </div>
      <div className="xp-body">{children}</div>
    </div>
  )
}
