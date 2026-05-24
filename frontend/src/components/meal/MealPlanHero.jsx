import { motion } from 'framer-motion'
import { getDoshaColors } from '@/utils/doshaColors'
import { doshas } from '@/data/doshaInfo'

export default function MealPlanHero({ doshaType, reasoning }) {
  const dominant = doshaType?.split('-')[0] || 'Vata'
  const colors = getDoshaColors(doshaType)
  const meta = doshas.find((d) => d.name === dominant)

  return (
    <motion.header
      className={`glass-panel relative overflow-hidden border ${colors.border} p-6 sm:p-10`}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.gradient}`} />
      <div className="relative">
        <p className="text-xs font-medium uppercase tracking-widest text-cream-400">
          Personalized Ayurvedic Plan
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-cream-50 sm:text-4xl">
          {meta?.emoji} {doshaType} Constitution
        </h1>
        <p className="mt-2 text-cream-300">{meta?.element} · Rule-based wellness engine</p>
        {reasoning && (
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-cream-400">{reasoning}</p>
        )}
      </div>
    </motion.header>
  )
}
