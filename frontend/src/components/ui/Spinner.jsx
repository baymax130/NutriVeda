import { motion } from 'framer-motion'

const sizes = {
  sm: 'h-5 w-5',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
}

export default function Spinner({ size = 'md', className = '', label = 'Loading' }) {
  return (
    <div className={`relative inline-flex items-center justify-center ${sizes[size]} ${className}`} role="status" aria-label={label}>
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-emerald-500/20"
        aria-hidden
      />
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-transparent border-t-emerald-400 border-r-teal-400"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        aria-hidden
      />
      <motion.div
        className="absolute inset-1 rounded-full bg-emerald-500/10 blur-sm"
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.05, 0.9] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />
    </div>
  )
}

export function LoadingScreen({ message = 'Loading your wellness space…' }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-charcoal-950">
      <Spinner size="lg" />
      <p className="text-sm font-medium text-cream-300">{message}</p>
    </div>
  )
}
