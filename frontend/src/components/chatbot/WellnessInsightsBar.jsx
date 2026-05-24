import { motion } from 'framer-motion'

export default function WellnessInsightsBar({ insights = [] }) {
  if (!insights.length) return null

  return (
    <div className="shrink-0 space-y-1.5 border-b border-white/5 px-4 py-2">
      {insights.map((item, i) => (
        <motion.p
          key={item.text}
          className="rounded-lg border border-teal-500/20 bg-teal-500/10 px-2.5 py-1.5 text-[11px] text-teal-100/90"
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.06 }}
        >
          {item.text}
        </motion.p>
      ))}
    </div>
  )
}
