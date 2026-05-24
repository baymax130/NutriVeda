export default function QuizProgress({ current, total }) {
  const percent = total > 0 ? Math.round((current / total) * 100) : 0

  return (
    <div className="mb-6">
      <div className="mb-2 flex justify-between text-xs font-medium text-cream-300">
        <span>
          Question {current} / {total}
        </span>
        <span className="text-emerald-400">{percent}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-charcoal-700/80">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-saffron-500 transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
