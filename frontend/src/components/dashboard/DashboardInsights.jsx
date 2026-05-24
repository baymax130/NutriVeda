import { motion } from 'framer-motion'
import { Card } from '@/components/ui'
import { getDoshaMeta } from '@/data/doshaInsights'

export default function DashboardInsights({ dosha }) {
  if (!dosha) return null

  const meta = getDoshaMeta(dosha.dominant_dosha)

  const blocks = [
    { title: 'Your traits', items: meta.characteristics, icon: '✦' },
    { title: 'Watch for imbalance', items: meta.imbalanceRisks.slice(0, 3), icon: '⚡' },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {blocks.map((block, i) => (
        <motion.div
          key={block.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 + i * 0.06 }}
        >
          <Card hover={false}>
            <h3 className="mb-3 flex items-center gap-2 font-display font-semibold text-cream-50">
              <span>{block.icon}</span> {block.title}
            </h3>
            <ul className="space-y-2 text-sm text-cream-300">
              {block.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-emerald-400/70">•</span>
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
