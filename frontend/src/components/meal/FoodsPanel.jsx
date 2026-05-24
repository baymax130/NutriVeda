import { motion } from 'framer-motion'

export default function FoodsPanel({ prefer, avoid }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <motion.div
        className="glass-panel border border-emerald-500/20 p-5"
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h3 className="mb-2 font-display font-semibold text-emerald-300">Foods to prefer</h3>
        <p className="text-sm leading-relaxed text-cream-300">{prefer}</p>
      </motion.div>
      <motion.div
        className="glass-panel border border-red-400/20 p-5"
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h3 className="mb-2 font-display font-semibold text-red-300/90">Foods to avoid</h3>
        <p className="text-sm leading-relaxed text-cream-300">{avoid}</p>
      </motion.div>
    </div>
  )
}
