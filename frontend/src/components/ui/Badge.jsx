const variants = {
  default: 'bg-charcoal-700/80 text-cream-200 border-white/5',
  primary: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  secondary: 'bg-saffron-500/15 text-saffron-400 border-saffron-500/25',
  accent: 'bg-teal-500/15 text-teal-400 border-teal-500/25',
  success: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
}

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
