import { motion } from 'framer-motion'

const floats = [
  { emoji: '🪷', className: 'left-[8%] top-[18%] text-4xl sm:text-5xl', duration: 7 },
  { emoji: '🌿', className: 'right-[12%] top-[22%] text-3xl sm:text-4xl', duration: 9 },
  { emoji: '☯', className: 'left-[15%] bottom-[28%] text-3xl opacity-60', duration: 11 },
  { emoji: '🍃', className: 'right-[8%] bottom-[32%] text-4xl sm:text-5xl', duration: 8 },
  { emoji: '✨', className: 'left-[45%] top-[12%] text-2xl opacity-50', duration: 6 },
  { emoji: '🌙', className: 'right-[28%] bottom-[18%] text-3xl opacity-40', duration: 10 },
]

const rings = [
  { className: 'left-[20%] top-[30%] h-32 w-32 border-emerald-500/20', duration: 14 },
  { className: 'right-[18%] top-[40%] h-48 w-48 border-teal-500/15', duration: 18 },
  { className: 'left-[55%] bottom-[25%] h-24 w-24 border-saffron-500/20', duration: 12 },
]

export default function FloatingAyurvedaVisuals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {rings.map((ring, i) => (
        <motion.div
          key={`ring-${i}`}
          className={`absolute rounded-full border ${ring.className}`}
          animate={{ rotate: 360, scale: [1, 1.08, 1] }}
          transition={{ duration: ring.duration, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      {floats.map((item, i) => (
        <motion.span
          key={i}
          className={`absolute select-none ${item.className}`}
          animate={{ y: [0, -18, 0], x: [0, 8, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: item.duration, repeat: Infinity, ease: 'easeInOut' }}
        >
          {item.emoji}
        </motion.span>
      ))}

      {/* Central wellness graphic placeholder */}
      <motion.div
        className="absolute left-1/2 top-1/2 hidden h-64 w-64 -translate-x-1/2 -translate-y-1/2 lg:block xl:h-80 xl:w-80"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="relative h-full w-full">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500/20 via-teal-500/10 to-saffron-500/15 blur-2xl" />
          <div className="absolute inset-4 rounded-full border border-white/10 bg-charcoal-900/40 backdrop-blur-xl">
            <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
              <span className="text-5xl">🧘</span>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400/80">
                Mind · Body · Balance
              </p>
              <div className="mt-2 h-px w-16 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
            </div>
          </div>
          <motion.div
            className="absolute -right-2 top-8 rounded-2xl border border-white/10 bg-charcoal-800/80 px-3 py-2 text-xs text-cream-200 backdrop-blur-md"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Dosha synced ✓
          </motion.div>
          <motion.div
            className="absolute -left-4 bottom-12 rounded-2xl border border-white/10 bg-charcoal-800/80 px-3 py-2 text-xs text-cream-200 backdrop-blur-md"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
          >
            +24 wellness pts
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
