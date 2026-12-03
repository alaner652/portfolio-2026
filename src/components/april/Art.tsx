export function Rose({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d="M60 78 C30 70 8 84 4 108 C30 112 50 100 60 78Z" fill="#1f8a1f" stroke="#0b4d0b" strokeWidth="2" />
      <path d="M60 78 C90 70 112 84 116 108 C90 112 70 100 60 78Z" fill="#2aa52a" stroke="#0b4d0b" strokeWidth="2" />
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
      <ellipse cx="44" cy="30" rx="10" ry="4" fill="#fff" opacity=".35" transform="rotate(-30 44 30)" />
    </svg>
  )
}

export function Thinker({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden="true">
      <path
        d="M52 60 C60 14 150 10 166 62 C186 78 184 132 160 150 C150 176 96 186 70 164 C34 152 30 92 52 60Z"
        fill="#f1ecdf"
        stroke="#3a352b"
        strokeWidth="3"
      />
      <path d="M84 84 q14 -14 30 -4" fill="none" stroke="#3a352b" strokeWidth="5" strokeLinecap="round" />
      <path d="M128 70 q14 -6 24 4" fill="none" stroke="#3a352b" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="100" cy="98" rx="9" ry="6" fill="#3a352b" />
      <ellipse cx="140" cy="92" rx="9" ry="6" fill="#3a352b" />
      <path d="M104 132 q20 10 38 -4" fill="none" stroke="#3a352b" strokeWidth="4" strokeLinecap="round" />
      <g fill="#3a352b">
        <circle cx="92" cy="150" r="1.6" />
        <circle cx="104" cy="158" r="1.6" />
        <circle cx="120" cy="160" r="1.6" />
        <circle cx="136" cy="154" r="1.6" />
        <circle cx="150" cy="142" r="1.6" />
        <circle cx="112" cy="150" r="1.6" />
      </g>
      <path
        d="M40 214 C30 180 50 160 78 158 C96 150 118 152 122 164 C126 176 104 178 96 180 C100 196 92 212 84 218Z"
        fill="#f1ecdf"
        stroke="#3a352b"
        strokeWidth="3"
      />
      <path d="M70 176 l18 -6 M66 188 l22 -4" stroke="#3a352b" strokeWidth="2.5" strokeLinecap="round" />
      <g stroke="#3a352b" strokeWidth="2" strokeLinecap="round">
        <path d="M60 40 l-6 -12 M90 22 l-2 -14 M126 20 l4 -13 M158 38 l10 -9" />
      </g>
    </svg>
  )
}

export function Duck({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 200" className={className} aria-hidden="true">
      <ellipse cx="118" cy="140" rx="84" ry="52" fill="#ffd400" stroke="#8a5a00" strokeWidth="3" />
      <path d="M170 120 q40 -30 44 10 q-20 14 -44 8Z" fill="#ffe55c" stroke="#8a5a00" strokeWidth="3" />
      <circle cx="78" cy="78" r="50" fill="#ffd400" stroke="#8a5a00" strokeWidth="3" />
      <path d="M36 88 C10 84 4 102 30 108 C44 108 50 100 50 94Z" fill="#ff7a00" stroke="#8a3a00" strokeWidth="3" />
      <path d="M44 62 h78 v16 q-10 14 -26 0 h-10 q-16 14 -30 0Z" fill="#111" />
      <path d="M52 66 l10 0 M98 66 l10 0" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M150 60 l8 -26 l8 26 l26 8 l-26 8 l-8 26 l-8 -26 l-26 -8Z" fill="#fff36b" stroke="#ff9d00" strokeWidth="2" />
    </svg>
  )
}

export function Sticker({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect width="100" height="100" fill="#000" />
      <circle cx="46" cy="36" r="13" fill="#e21b1b" />
      <rect x="36" y="46" width="11" height="40" rx="5.5" fill="#7fd6ea" transform="rotate(8 41 66)" />
      <rect x="52" y="46" width="11" height="40" rx="5.5" fill="#7fd6ea" transform="rotate(-10 57 66)" />
    </svg>
  )
}
