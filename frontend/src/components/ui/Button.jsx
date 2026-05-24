import { motion } from 'framer-motion'

const variants = {
  primary:
    'relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-500 text-charcoal-950 font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:from-emerald-400 hover:to-teal-400',
  secondary:
    'glass-panel text-cream-50 border-white/10 hover:border-saffron-500/40 hover:bg-charcoal-800/80 hover:shadow-saffron-500/10',
  ghost:
    'text-cream-200 hover:bg-white/5 hover:text-cream-50',
  gradient:
    'relative overflow-hidden bg-gradient-to-r from-emerald-500 via-teal-500 to-saffron-500 text-charcoal-950 font-semibold shadow-lg shadow-emerald-500/20 hover:shadow-saffron-500/20',
  outline:
    'border border-emerald-500/40 bg-transparent text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-400/60',
  danger: 'bg-red-500/90 text-white hover:bg-red-400 shadow-lg shadow-red-500/20',
}

const sizes = {
  sm: 'px-4 py-2 text-xs rounded-xl',
  md: 'px-5 py-2.5 text-sm rounded-2xl',
  lg: 'px-7 py-3.5 text-base rounded-2xl',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  glow = false,
  ...props
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.02, y: -1 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 focus-ring ${variants[variant]} ${sizes[size]} ${glow ? 'glow-emerald' : ''} ${className}`}
      {...props}
    >
      {(variant === 'primary' || variant === 'gradient') && (
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden
        />
      )}
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
