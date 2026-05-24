import { motion } from 'framer-motion'

export default function WellnessBanner({ title, children, icon = '🪷', variant = 'primary' }) {
  const variants = {
    primary: 'from-emerald-500/20 via-teal-500/10 to-transparent border-emerald-500/20',
    warm: 'from-amber-500/20 via-orange-500/10 to-transparent border-amber-500/20',
    cool: 'from-sky-500/20 via-indigo-500/10 to-transparent border-sky-500/20',
  }

  return (
    <motion.div
      className={`glass-panel border bg-gradient-to-r p-6 sm:p-8 ${variants[variant] || variants.primary}`}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="flex items-start gap-4">
        <span className="text-3xl">{icon}</span>
        <div>
          <h3 className="font-display text-lg font-semibold text-cream-50">{title}</h3>
          <div className="mt-2 text-sm leading-relaxed text-cream-300">{children}</div>
        </div>
      </div>
    </motion.div>
  )
}
