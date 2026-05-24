import { motion } from 'framer-motion'
import { Button } from '@/components/ui'

export default function QuizResult({ dosha, onRetake }) {
  if (!dosha) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center"
    >
      <p className="text-sm text-gray-400">Your primary dosha</p>
      <h3 className="mt-2 font-display text-3xl font-bold text-gradient">{dosha.name}</h3>
      <p className="mt-2 text-gray-400">{dosha.element}</p>
      {dosha.traits?.length > 0 && (
        <ul className="mt-4 space-y-1 text-sm text-gray-400">
          {dosha.traits.map((trait) => (
            <li key={trait}>{trait}</li>
          ))}
        </ul>
      )}
      <Button className="mt-6" onClick={onRetake}>
        Retake quiz
      </Button>
    </motion.div>
  )
}
