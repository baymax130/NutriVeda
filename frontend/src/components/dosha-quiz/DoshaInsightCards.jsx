import { motion } from 'framer-motion'
import { Card } from '@/components/ui'

const sections = [
  { key: 'characteristics', title: 'Characteristics', icon: '✦' },
  { key: 'foodSuggestions', title: 'Food suggestions', icon: '🥗' },
  { key: 'imbalanceRisks', title: 'Imbalance risks', icon: '⚡' },
  { key: 'wellnessTips', title: 'Wellness tips', icon: '🌿' },
]

export default function DoshaInsightCards({ meta }) {
  if (!meta) return null

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {sections.map((section, i) => (
        <motion.div
          key={section.key}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + i * 0.08 }}
        >
          <Card className="h-full" hover={false}>
            <h3 className="mb-3 flex items-center gap-2 font-display text-base font-semibold text-cream-50">
              <span className="text-lg">{section.icon}</span>
              {section.title}
            </h3>
            <ul className="space-y-2 text-sm text-cream-300">
              {(meta[section.key] || []).map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-emerald-400/80">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
