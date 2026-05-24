/** Ayurvedic AI assistant icon for launcher & chat avatar */
export default function AyurAiIcon({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <circle cx="16" cy="16" r="14" fill="url(#ayur-bg)" />
      <circle cx="16" cy="16" r="11" stroke="#34d399" strokeOpacity="0.35" strokeWidth="0.75" />
      <path
        d="M16 7c-.8 6.5-4.5 9-4.5 13a4.5 4.5 0 1 0 9 0c0-4-3.7-6.5-4.5-13z"
        fill="#6ee7b7"
      />
      <rect x="10" y="19" width="12" height="7" rx="3.5" fill="#134e4a" fillOpacity="0.85" />
      <circle cx="12.5" cy="22" r="1.2" fill="#a7f3d0" />
      <circle cx="19.5" cy="22" r="1.2" fill="#a7f3d0" />
      <path d="M14 24.5h4" stroke="#34d399" strokeWidth="0.8" strokeLinecap="round" />
      <defs>
        <radialGradient id="ayur-bg" cx="16" cy="14" r="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#064e3b" />
          <stop offset="1" stopColor="#022c22" />
        </radialGradient>
      </defs>
    </svg>
  )
}
