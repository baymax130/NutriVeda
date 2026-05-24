import { motion } from 'framer-motion'
import { getWellnessLabel } from '@/data/wellnessFields'

export default function MealLogHistory({ logs = [] }) {
  if (!logs.length) {
    return (
      <p className="rounded-2xl border border-dashed border-white/10 py-8 text-center text-sm text-cream-400">
        No meals logged yet — your history will appear here.
      </p>
    )
  }

  return (
    <ul className="space-y-3">
      {logs.map((log, i) => (
        <motion.li
          key={log.id}
          className="glass-panel flex flex-wrap items-start justify-between gap-3 p-4"
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.04 }}
        >
          <div className="min-w-0 flex-1">
            <p className="font-medium capitalize text-cream-100">{log.meal_type}</p>
            <p className="mt-1 text-sm text-cream-400 line-clamp-2">{log.foods}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Tag>{getWellnessLabel(log.mood_after_meal)}</Tag>
              <Tag>{getWellnessLabel(log.digestion_after_meal)}</Tag>
              <Tag>{getWellnessLabel(log.water_intake)}</Tag>
              <Tag>{getWellnessLabel(log.quantity)}</Tag>
              {log.energy_level && <Tag>{getWellnessLabel(log.energy_level)}</Tag>}
              {log.stress_level && <Tag>{getWellnessLabel(log.stress_level)}</Tag>}
            </div>
            <p className="mt-2 text-xs text-cream-500">
              {new Date(log.meal_time).toLocaleString()}
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${
              log.points_earned >= 0
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-orange-500/20 text-orange-300'
            }`}
          >
            {log.points_earned >= 0 ? '+' : ''}
            {log.points_earned} pts
          </span>
        </motion.li>
      ))}
    </ul>
  )
}

function Tag({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-xs text-cream-400">
      {children}
    </span>
  )
}
