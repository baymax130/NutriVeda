/** Cute floating AYUR AI mascot for the global launcher */
export default function AyurAiRobot({ className = 'h-full w-full' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="ayur-robot-body" x1="36" y1="28" x2="84" y2="98" gradientUnits="userSpaceOnUse">
          <stop stopColor="#86efac" />
          <stop offset="1" stopColor="#14b8a6" />
        </linearGradient>
        <linearGradient id="ayur-robot-face" x1="40" y1="40" x2="80" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#064e3b" />
          <stop offset="1" stopColor="#022c22" />
        </linearGradient>
        <radialGradient id="ayur-robot-glow" cx="60" cy="62" r="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34d399" stopOpacity="0.55" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="60" cy="62" r="54" fill="url(#ayur-robot-glow)" />

      {/* Chakra halo */}
      <circle cx="60" cy="60" r="48" stroke="#6ee7b7" strokeOpacity="0.25" strokeWidth="1.5" fill="none" />
      <circle cx="60" cy="60" r="40" stroke="#2dd4bf" strokeOpacity="0.18" strokeWidth="1" fill="none" />

      {/* Leaf crown */}
      <path
        d="M60 14c-2 14-12 18-12 28a12 12 0 1 0 24 0c0-10-10-14-12-28z"
        fill="#34d399"
      />
      <path d="M60 22v18" stroke="#022c22" strokeOpacity="0.2" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="60" cy="12" r="5" stroke="#a7f3d0" strokeOpacity="0.7" strokeWidth="1.2" fill="none" />

      {/* Body */}
      <ellipse cx="60" cy="78" rx="34" ry="28" fill="url(#ayur-robot-body)" />
      <ellipse cx="60" cy="78" rx="34" ry="28" stroke="#34d399" strokeOpacity="0.45" strokeWidth="1.5" />

      {/* Head */}
      <circle cx="60" cy="58" r="28" fill="url(#ayur-robot-face)" />
      <circle cx="60" cy="58" r="28" stroke="#2dd4bf" strokeOpacity="0.35" strokeWidth="1.2" />

      {/* Cheek blush */}
      <ellipse cx="42" cy="64" rx="6" ry="3.5" fill="#f472b6" fillOpacity="0.35" />
      <ellipse cx="78" cy="64" rx="6" ry="3.5" fill="#f472b6" fillOpacity="0.35" />

      {/* Big cute eyes */}
      <ellipse cx="48" cy="54" rx="7" ry="8" fill="#ecfdf5" />
      <ellipse cx="72" cy="54" rx="7" ry="8" fill="#ecfdf5" />
      <circle cx="49" cy="55" r="3.5" fill="#022c22" />
      <circle cx="73" cy="55" r="3.5" fill="#022c22" />
      <circle cx="50.5" cy="53" r="1.4" fill="#fff" fillOpacity="0.9" />
      <circle cx="74.5" cy="53" r="1.4" fill="#fff" fillOpacity="0.9" />

      {/* Happy smile */}
      <path
        d="M48 68c4 5 20 5 24 0"
        stroke="#34d399"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Little arms */}
      <ellipse cx="22" cy="72" rx="8" ry="12" fill="#6ee7b7" fillOpacity="0.9" />
      <ellipse cx="98" cy="72" rx="8" ry="12" fill="#6ee7b7" fillOpacity="0.9" />

      {/* AI sparkle */}
      <path
        d="M94 28l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5 1.5-4.5z"
        fill="#a7f3d0"
        fillOpacity="0.95"
      />
    </svg>
  )
}
