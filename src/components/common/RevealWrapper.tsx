interface RevealWrapperProps {
  children: React.ReactNode
  className?: string
}

export function RevealWrapper({ children, className }: RevealWrapperProps) {
  return <div className={className}>{children}</div>
}
