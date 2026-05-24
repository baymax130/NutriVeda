export default function FormSelect({
  label,
  name,
  value,
  onChange,
  options = [],
  error,
  placeholder = 'Select…',
  className = '',
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-cream-200">
          {label}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full appearance-none rounded-2xl border border-white/[0.08] bg-charcoal-800/60 px-4 py-3 text-cream-50 transition-all focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${error ? 'border-red-500/60' : ''}`}
      >
        <option value="" disabled className="bg-charcoal-900">
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-charcoal-900">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  )
}
