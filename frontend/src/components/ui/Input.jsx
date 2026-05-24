export default function Input({ label, error, className = '', id, ...props }) {
  const inputId = id || props.name

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-cream-200">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-2xl border border-white/[0.08] bg-charcoal-800/60 px-4 py-3 text-cream-50 placeholder-cream-300/50 backdrop-blur-sm transition-all duration-300 hover:border-white/12 focus:border-emerald-500/50 focus:bg-charcoal-800/80 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${error ? 'border-red-500/60' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  )
}
