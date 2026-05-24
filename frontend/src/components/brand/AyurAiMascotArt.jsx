import { useId } from 'react'

/** Transparent SVG mascot — no background shape */
export default function AyurAiMascotArt({ className = 'h-full w-full' }) {
  const uid = useId().replace(/:/g, '')
  const body = `m-body-${uid}`
  const face = `m-face-${uid}`
  const hover = `m-hover-${uid}`
  const glow = `m-glow-${uid}`

  return (
    <svg
      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={body} x1="60" y1="50" x2="140" y2="175" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4ade80" />
          <stop offset="0.5" stopColor="#10b981" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={face} x1="70" y1="75" x2="130" y2="125" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fdba74" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
        <radialGradient id={hover} cx="100" cy="195" r="45" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34d399" stopOpacity="0.85" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
        <filter id={glow} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path d="M28 48l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" fill="#6ee7b7" fillOpacity="0.9" />
      <path d="M168 72l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5 1.5-4.5z" fill="#a7f3d0" />
      <ellipse cx="100" cy="198" rx="52" ry="16" fill={`url(#${hover})`} />

      <path
        d="M38 118c-8 4-14 14-12 24 2 8 8 10 14 6"
        stroke="#10b981"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <ellipse cx="28" cy="158" rx="10" ry="8" fill="#fdba74" />
      <path
        d="M162 118c8 4 14 14 12 24-2 8-8 10-14 6"
        stroke="#10b981"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <ellipse cx="172" cy="158" rx="10" ry="8" fill="#fdba74" />

      <circle cx="100" cy="115" r="72" fill={`url(#${body})`} filter={`url(#${glow})`} />
      <circle cx="100" cy="115" r="72" stroke="#34d399" strokeOpacity="0.3" strokeWidth="1.5" />

      <line x1="138" y1="52" x2="148" y2="32" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
      <circle cx="149" cy="30" r="6" fill="#10b981" stroke="#6ee7b7" strokeWidth="1.5" />

      <circle cx="72" cy="78" r="4" fill="#ef4444" fillOpacity="0.85" />
      <circle cx="128" cy="78" r="4" fill="#ef4444" fillOpacity="0.85" />

      <rect x="62" y="88" width="76" height="58" rx="14" fill={`url(#${face})`} />
      <circle cx="82" cy="115" r="11" fill="#dc2626" />
      <circle cx="118" cy="115" r="11" fill="#dc2626" />
      <circle cx="85" cy="112" r="3" fill="#fecaca" fillOpacity="0.85" />
      <circle cx="121" cy="112" r="3" fill="#fecaca" fillOpacity="0.85" />
    </svg>
  )
}
