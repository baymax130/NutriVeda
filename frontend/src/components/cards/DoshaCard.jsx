import { motion } from 'framer-motion'
import Card from '@/components/ui/Card'

export default function DoshaCard({ name, element, traits = [], color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="h-full overflow-hidden" glow>
        <div className={`mb-5 h-1 rounded-full bg-gradient-to-r ${color}`} />
        <h3 className="font-display text-xl font-semibold text-cream-50">{name}</h3>
        <p className="mt-1 text-sm font-medium text-teal-400">{element}</p>
        <ul className="mt-5 space-y-2 text-sm text-cream-300">
          {traits.map((trait) => (
            <li key={trait} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-emerald-400" />
              {trait}
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  )
}
