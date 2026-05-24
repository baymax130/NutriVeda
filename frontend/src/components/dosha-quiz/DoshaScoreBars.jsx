import { motion } from 'framer-motion'

const COLORS = { vata: 'from-sky-400 to-indigo-500', pitta: 'from-orange-400 to-red-500', kapha: 'from-emerald-400 to-teal-500' }

export default function DoshaScoreBars({ distribution = {}, scores = {} }) {
  const items = [
    { key: 'vata', label: 'Vata', pct: distribution.vata ?? 0, raw: scores.vata_score },
    { key: 'pitta', label: 'Pitta', pct: distribution.pitta ?? 0, raw: scores.pitta_score },
    { key: 'kapha', label: 'Kapha', pct: distribution.kapha ?? 0, raw: scores.kapha_score },
  ]

  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={item.key}>
          <div className="mb-1.5 flex justify-between text-sm">
            <span className="font-medium text-cream-200">{item.label}</span>
            <span className="text-cream-300">
              {item.pct}% {item.raw != null && <span className="text-cream-300/50">({item.raw} pts)</span>}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-charcoal-700/80">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${COLORS[item.key]}`}
              initial={{ width: 0 }}
              animate={{ width: `${item.pct}%` }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
