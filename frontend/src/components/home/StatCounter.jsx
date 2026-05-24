import { useCountUp } from '@/hooks/useCountUp'

function formatValue(value, suffix) {
  if (suffix === '%') return `${value}${suffix}`
  if (value >= 1000) return `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k${suffix}`
  return `${value.toLocaleString()}${suffix}`
}

export default function StatCounter({ value, suffix = '', label, icon }) {
  const { ref, value: count } = useCountUp(value)

  return (
    <div
      ref={ref}
      className="glass-panel-hover group relative overflow-hidden p-6 text-center sm:p-8"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="mb-3 block text-3xl">{icon}</span>
      <p className="font-display text-3xl font-bold text-gradient sm:text-4xl lg:text-5xl">
        {formatValue(count, suffix)}
      </p>
      <p className="mt-2 text-sm font-medium text-cream-300">{label}</p>
    </div>
  )
}
