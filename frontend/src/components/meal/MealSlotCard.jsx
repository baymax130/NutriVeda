import { motion } from 'framer-motion'
import { getDoshaColors } from '@/utils/doshaColors'

const SLOT_META = {
  breakfast: { icon: '🌅', time: '7 – 9 AM' },
  lunch: { icon: '☀️', time: '12 – 2 PM' },
  dinner: { icon: '🌙', time: '6 – 8 PM' },
  snacks: { icon: '🍃', time: 'Between meals' },
}

export default function MealSlotCard({ slot, meal, doshaType, index = 0 }) {
  const colors = getDoshaColors(doshaType)
  const meta = SLOT_META[slot] || { icon: '✦', time: '' }

  if (!meal) return null

  return (
    <motion.article
      className={`glass-panel relative overflow-hidden border ${colors.border} ${colors.glow} shadow-lg`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-60`} />
      <div className="relative p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div>
            <span className="text-2xl">{meta.icon}</span>
            <h3 className="mt-1 font-display text-lg font-semibold capitalize text-cream-50">
              {slot}
            </h3>
            <p className="text-xs text-cream-400">{meta.time}</p>
          </div>
          <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${colors.badge}`}>
            {doshaType?.split('-')[0]}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <p className="font-medium text-cream-100">{meal.title}</p>
          {meal.calories && (
            <span className="text-xs text-cream-500">{meal.calories} kcal</span>
          )}
        </div>
        <ul className="mt-3 space-y-1.5 text-sm text-cream-300">
          {meal.items?.map((item) => (
            <li key={item} className="flex gap-2">
              <span className={colors.accent}>•</span>
              {item}
            </li>
          ))}
        </ul>
        {meal.ayurvedic_note && (
          <p className={`mt-4 border-t border-white/10 pt-3 text-xs italic ${colors.accent}`}>
            {meal.ayurvedic_note}
          </p>
        )}
      </div>
    </motion.article>
  )
}
