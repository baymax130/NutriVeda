import { motion } from 'framer-motion'

export default function AuthPanel({ title, subtitle, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel relative w-full overflow-hidden p-6 sm:p-8"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-saffron-500/15 blur-3xl" />

      <div className="relative z-10">
        <h1 className="font-display text-2xl font-bold tracking-tight text-cream-50 sm:text-3xl">
          {title}
        </h1>
        {subtitle && <p className="body-muted mt-2 text-sm sm:text-base">{subtitle}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </motion.div>
  )
}
