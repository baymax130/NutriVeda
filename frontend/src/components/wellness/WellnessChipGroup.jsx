import { motion } from 'framer-motion'

const TONE_STYLES = {
  positive: {
    active: 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100 shadow-lg shadow-emerald-500/15',
    idle: 'border-white/10 bg-white/[0.04] text-cream-300 hover:border-emerald-500/30 hover:bg-emerald-500/10',
  },
  neutral: {
    active: 'border-teal-400/50 bg-teal-500/15 text-teal-100 shadow-lg shadow-teal-500/10',
    idle: 'border-white/10 bg-white/[0.04] text-cream-300 hover:border-teal-500/30 hover:bg-teal-500/10',
  },
  caution: {
    active: 'border-amber-400/50 bg-amber-500/15 text-amber-100 shadow-lg shadow-amber-500/10',
    idle: 'border-white/10 bg-white/[0.04] text-cream-300 hover:border-amber-500/30 hover:bg-amber-500/10',
  },
}

export default function WellnessChipGroup({
  label,
  hint,
  name,
  value,
  onChange,
  options = [],
  columns = 'auto',
}) {
  const gridClass =
    columns === 2
      ? 'grid grid-cols-1 gap-2 sm:grid-cols-2'
      : columns === 4
        ? 'grid grid-cols-2 gap-2 sm:grid-cols-4'
        : 'flex flex-wrap gap-2'

  return (
    <fieldset className="space-y-3">
      <div>
        <legend className="text-sm font-medium text-cream-200">{label}</legend>
        {hint && <p className="mt-0.5 text-xs text-cream-500">{hint}</p>}
      </div>
      <div className={gridClass} role="radiogroup" aria-label={label}>
        {options.map((opt) => {
          const selected = value === opt.value
          const tone = TONE_STYLES[opt.tone] || TONE_STYLES.neutral
          return (
            <motion.button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={selected}
              name={name}
              onClick={() => onChange(opt.value)}
              className={`relative flex min-w-[7.5rem] flex-1 items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left text-sm font-medium transition-colors duration-300 sm:min-w-0 ${
                selected ? tone.active : tone.idle
              }`}
              whileTap={{ scale: 0.97 }}
              layout
            >
              <span className="text-lg leading-none" aria-hidden>
                {opt.icon}
              </span>
              <span className="leading-snug">{opt.label}</span>
              {selected && (
                <motion.span
                  className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-emerald-400"
                  layoutId={`${name}-indicator`}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          )
        })}
      </div>
    </fieldset>
  )
}
