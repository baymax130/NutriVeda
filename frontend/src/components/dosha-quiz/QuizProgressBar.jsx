import { motion } from 'framer-motion'

export default function QuizProgressBar({ current, total }) {
  const percent = total > 0 ? Math.round((current / total) * 100) : 0

  return (
    <div className="mb-8">
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-medium text-cream-200">
          Question {current} of {total}
        </span>
        <span className="font-semibold text-emerald-400">{percent}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-charcoal-700/80">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-saffron-500"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}
