/** Lightweight SVG mark + NutriVeda wordmark */
export function NutriVedaMark({ className = 'h-9 w-9' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="nv-leaf" x1="8" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34d399" />
          <stop offset="1" stopColor="#14b8a6" />
        </linearGradient>
        <radialGradient id="nv-glow" cx="20" cy="20" r="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34d399" stopOpacity="0.35" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="18" fill="url(#nv-glow)" />
      <circle cx="20" cy="20" r="14" stroke="#34d399" strokeOpacity="0.25" strokeWidth="0.75" />
      <circle cx="20" cy="20" r="9" stroke="#2dd4bf" strokeOpacity="0.2" strokeWidth="0.5" />
      <path d="M20 8c-1 8-6 11-6 16a6 6 0 1 0 12 0c0-5-5-8-6-16z" fill="url(#nv-leaf)" />
      <path
        d="M20 12v14"
        stroke="#022c22"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="28" cy="12" r="2.5" fill="#a7f3d0" fillOpacity="0.9" />
      <circle cx="28" cy="12" r="1" fill="#064e3b" />
      <path d="M27 12h2M28 11v2" stroke="#064e3b" strokeWidth="0.5" strokeLinecap="round" />
    </svg>
  )
}

export default function NutriVedaLogo({
  className = '',
  markClassName = 'h-9 w-9',
  textClassName = 'text-lg sm:text-xl',
  showText = true,
}) {
  return (
    <span className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative shrink-0 transition-transform duration-300 group-hover:scale-[1.04]">
        <span className="absolute inset-0 rounded-xl bg-emerald-400/25 blur-md opacity-50 transition-opacity duration-300 group-hover:opacity-90" />
        <span className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/25 to-teal-500/10 p-0.5 ring-1 ring-emerald-400/35 shadow-sm shadow-emerald-500/20">
          <NutriVedaMark className={markClassName} />
        </span>
      </span>
      {showText && (
        <span
          className={`font-display leading-none ${textClassName}`}
        >
          <span className="font-medium tracking-[0.12em] text-emerald-100/90">Nutri</span>
          <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text font-semibold tracking-[0.06em] text-transparent">
            Veda
          </span>
        </span>
      )}
    </span>
  )
}
