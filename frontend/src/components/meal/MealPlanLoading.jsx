import { motion } from 'framer-motion'
import { Spinner } from '@/components/ui'

export default function MealPlanLoading({ message = 'Crafting your Ayurvedic meal plan…' }) {
  return (
    <motion.div
      className="glass-panel flex min-h-[320px] flex-col items-center justify-center gap-6 p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Spinner size="lg" />
      <div className="text-center">
        <p className="font-display text-lg font-semibold text-cream-50">{message}</p>
        <p className="mt-2 text-sm text-cream-400">
          Balancing dosha, digestion, and lifestyle signals…
        </p>
      </div>
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-2 w-2 rounded-full bg-emerald-400"
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </motion.div>
  )
}
