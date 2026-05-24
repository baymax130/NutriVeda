export default function OptionPills({ label, name, value, options, onChange, error }) {
  return (
    <div className="space-y-2">
      {label && <p className="text-sm font-medium text-cream-200">{label}</p>}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange({ target: { name, value: opt.value } })}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
              value === opt.value
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400 shadow-lg shadow-emerald-500/10'
                : 'border-white/[0.08] bg-charcoal-900/50 text-cream-300 hover:border-white/15 hover:text-cream-50'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  )
}
