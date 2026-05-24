import { motion } from 'framer-motion'
import AnimatedCounter from '@/components/ui/AnimatedCounter'

export default function MealLogResult({ analysis, onDismiss }) {
  if (!analysis) return null

  const positive = analysis.points >= 0

  return (
    <motion.div
      className={`glass-panel overflow-hidden border ${positive ? 'border-emerald-500/30' : 'border-orange-500/30'}`}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div
        className={`bg-gradient-to-r p-6 ${positive ? 'from-emerald-500/20 to-teal-500/10' : 'from-orange-500/20 to-red-500/10'}`}
      >
        <p className="text-xs uppercase tracking-wider text-cream-400">Ayurvedic analysis</p>
        <div className="mt-2 flex flex-wrap items-end gap-4">
          <div>
            <span
              className={`font-display text-4xl font-bold ${positive ? 'text-emerald-300' : 'text-orange-300'}`}
            >
              {positive ? '+' : ''}
              <AnimatedCounter value={analysis.points} />
            </span>
            <span className="ml-2 text-cream-400">wellness points</span>
          </div>
        </div>
        <p className="mt-3 text-cream-100">{analysis.summary}</p>
      </div>

      <div className="space-y-4 p-6">
        {analysis.ayurvedic_explanation && (
          <div>
            <h4 className="text-sm font-semibold text-emerald-300">Ayurvedic explanation</h4>
            <p className="mt-1 text-sm text-cream-300">{analysis.ayurvedic_explanation}</p>
          </div>
        )}
        {analysis.digestion_guidance && (
          <div>
            <h4 className="text-sm font-semibold text-teal-300">Digestion guidance</h4>
            <p className="mt-1 text-sm text-cream-300">{analysis.digestion_guidance}</p>
          </div>
        )}
        {analysis.wellness_suggestions?.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-amber-300/90">Suggestions</h4>
            <ul className="mt-2 space-y-1.5 text-sm text-cream-300">
              {analysis.wellness_suggestions.map((s) => (
                <li key={s} className="flex gap-2">
                  <span className="text-emerald-400">→</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
        {analysis.food_results?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {analysis.food_results.map((f) => (
              <span
                key={f.name}
                className={`rounded-full px-3 py-1 text-xs ${
                  f.status === 'suitable'
                    ? 'bg-emerald-500/20 text-emerald-200'
                    : f.status === 'avoid'
                      ? 'bg-red-500/20 text-red-200'
                      : 'bg-white/10 text-cream-300'
                }`}
              >
                {f.name} ({f.status})
              </span>
            ))}
          </div>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="text-sm text-emerald-400 hover:text-emerald-300"
          >
            Log another meal →
          </button>
        )}
      </div>
    </motion.div>
  )
}
