export default function ChartEmptyState({ message = 'Log meals to see your trends here.' }) {
  return (
    <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 text-center">
      <span className="text-2xl opacity-60">📊</span>
      <p className="mt-3 text-sm text-cream-400">{message}</p>
    </div>
  )
}
