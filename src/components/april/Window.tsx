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
    <div className={`web-panel ${className}`}>
      <div className="web-panel-title">{title}</div>
      <div className="web-panel-body">{children}</div>
    </div>
  )
}
