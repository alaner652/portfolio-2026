export function Rose({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path
        d="M60 78 C30 70 8 84 4 108 C30 112 50 100 60 78Z"
        fill="#1f8a1f"
        stroke="#0b4d0b"
        strokeWidth="2"
      />
      <path
        d="M60 78 C90 70 112 84 116 108 C90 112 70 100 60 78Z"
        fill="#2aa52a"
        stroke="#0b4d0b"
        strokeWidth="2"
      />
      <circle cx="60" cy="52" r="44" fill="#b00012" stroke="#5c0008" strokeWidth="2" />
      <path d="M22 44 C30 18 62 6 88 22 C70 22 44 30 22 44Z" fill="#e3001b" />
      <path d="M100 40 C108 66 92 92 62 96 C82 82 94 62 100 40Z" fill="#d40018" />
      <path d="M20 58 C26 84 50 96 70 92 C50 86 32 74 20 58Z" fill="#ff1f3a" />
      <circle cx="60" cy="52" r="26" fill="#d40018" stroke="#5c0008" strokeWidth="1.5" />
      <path
        d="M60 52 m-16 0 a16 16 0 1 1 16 16 a12 12 0 1 1 -8 -20 a7 7 0 1 1 3 12"
        fill="none"
        stroke="#5c0008"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="44"
        cy="30"
        rx="10"
        ry="4"
        fill="#fff"
        opacity=".35"
        transform="rotate(-30 44 30)"
      />
    </svg>
  )
}
