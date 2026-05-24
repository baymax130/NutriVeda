import { motion } from 'framer-motion'
import AyurAiMascotArt from '@/components/brand/AyurAiMascotArt'

const floatAnim = {
  y: [0, -8, 0],
  transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
}

function MascotVisual({ className = '' }) {
  return (
    <>
      <span
        className="pointer-events-none absolute bottom-1 left-1/2 h-2.5 w-[55%] -translate-x-1/2 rounded-[100%] bg-emerald-400/60 blur-md sm:bottom-2 sm:h-3"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute bottom-0 left-1/2 h-4 w-[40%] -translate-x-1/2 rounded-[100%] bg-emerald-500/25 blur-xl sm:h-5"
        aria-hidden
      />
      <AyurAiMascotArt className={`relative z-[1] h-full w-full ${className}`} />
    </>
  )
}

/**
 * Bare floating robot — no card, circle, or button chrome.
 * Use decorative=true on AYUR AI page (companion only, chat already open).
 */
export default function AyurAiFloatingCompanion({
  onClick,
  className = '',
  ariaLabel = 'Open AYUR AI',
  decorative = false,
}) {
  const sizeClass =
    'relative block h-[80px] w-[72px] sm:h-[110px] sm:w-[100px]'

  if (decorative) {
    return (
      <motion.div
        className={[sizeClass, className].join(' ')}
        animate={floatAnim}
        aria-hidden
      >
        <MascotVisual />
      </motion.div>
    )
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      title="AYUR AI"
      animate={floatAnim}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className={[
        'group cursor-pointer border-0 bg-transparent p-0 appearance-none outline-none',
        sizeClass,
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400/60',
        className,
      ].join(' ')}
      style={{ WebkitAppearance: 'none' }}
    >
      <span
        className="pointer-events-none absolute bottom-1 left-1/2 h-2.5 w-[55%] -translate-x-1/2 rounded-[100%] bg-emerald-400/60 blur-md transition-all duration-300 group-hover:bg-emerald-300/70 group-hover:blur-lg sm:bottom-2 sm:h-3"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute bottom-0 left-1/2 h-4 w-[40%] -translate-x-1/2 rounded-[100%] bg-emerald-500/25 blur-xl sm:h-5"
        aria-hidden
      />
      <AyurAiMascotArt className="relative z-[1] h-full w-full" />
    </motion.button>
  )
}
