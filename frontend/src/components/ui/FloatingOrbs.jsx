import { motion } from 'framer-motion'

const orbs = [
  {
    className: 'left-[5%] top-[12%] h-72 w-72 bg-emerald-500/25',
    animate: { x: [0, 30, 0], y: [0, -20, 0] },
    duration: 14,
  },
  {
    className: 'right-[8%] top-[25%] h-96 w-96 bg-teal-500/20',
    animate: { x: [0, -25, 0], y: [0, 30, 0] },
    duration: 18,
  },
  {
    className: 'bottom-[15%] left-[35%] h-80 w-80 bg-saffron-500/15',
    animate: { x: [0, 20, 0], y: [0, -15, 0] },
    duration: 16,
  },
  {
    className: 'bottom-[30%] right-[20%] h-56 w-56 bg-emerald-400/10',
    animate: { x: [0, -15, 0], y: [0, 20, 0] },
    duration: 12,
  },
]

export default function FloatingOrbs({ className = '' }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-[100px] ${orb.className}`}
          animate={orb.animate}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
