import { motion } from 'framer-motion'

export default function QuizQuestion({ question, options = [], onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="mb-6 text-lg font-medium text-cream-50 sm:text-xl">{question}</p>
      <div className="space-y-3">
        {options.map((opt, i) => (
          <motion.button
            key={opt}
            type="button"
            onClick={() => onSelect(i)}
            whileHover={{ scale: 1.01, x: 4 }}
            whileTap={{ scale: 0.99 }}
            className="group w-full rounded-2xl border border-white/[0.08] bg-charcoal-800/50 px-5 py-4 text-left text-cream-200 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:shadow-lg hover:shadow-emerald-500/10"
          >
            <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white/5 text-xs font-bold text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
              {String.fromCharCode(65 + i)}
            </span>
            {opt}
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
