import { motion } from 'framer-motion'

export default function QuizQuestionCard({ question, options, onSelect, questionNumber }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -32 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="label-caps mb-2">Question {questionNumber}</p>
      <h2 className="mb-6 font-display text-xl font-semibold leading-snug text-cream-50 sm:text-2xl">
        {question}
      </h2>
      <div className="space-y-3">
        {options.map((opt, i) => (
          <motion.button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            whileHover={{ scale: 1.01, x: 4 }}
            whileTap={{ scale: 0.99 }}
            className="group flex w-full items-start gap-4 rounded-2xl border border-white/[0.08] bg-charcoal-800/50 px-5 py-4 text-left transition-all duration-300 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:shadow-lg hover:shadow-emerald-500/10"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/5 text-sm font-bold text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
              {String.fromCharCode(65 + i)}
            </span>
            <span className="pt-1 text-sm leading-relaxed text-cream-200 sm:text-base">
              {opt.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
