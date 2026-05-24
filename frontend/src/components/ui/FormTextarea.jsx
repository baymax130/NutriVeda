export default function FormTextarea({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  rows = 3,
  className = '',
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-cream-200">
          {label}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full resize-none rounded-2xl border border-white/[0.08] bg-charcoal-800/60 px-4 py-3 text-cream-50 placeholder-cream-300/50 transition-all focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${error ? 'border-red-500/60' : ''}`}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  )
}
