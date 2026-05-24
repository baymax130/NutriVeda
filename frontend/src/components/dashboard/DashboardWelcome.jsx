import { motion } from 'framer-motion'

export default function DashboardWelcome({ name }) {
  const firstName = name?.split(' ')[0] || 'Seeker'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="label-caps">Your vibe today</p>
      <h2 className="heading-lg mt-1">
        Hey, <span className="text-gradient">{firstName}</span>
      </h2>
      <p className="body-muted mt-2">Track balance, meals, and mindful moments in one place.</p>
    </motion.div>
  )
}
