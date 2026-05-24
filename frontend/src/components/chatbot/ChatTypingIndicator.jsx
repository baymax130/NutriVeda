import { motion } from 'framer-motion'
import AyurAiIcon from '@/components/brand/AyurAiIcon'

export default function ChatTypingIndicator() {
  return (
    <motion.div
      className="flex justify-start gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 ring-1 ring-emerald-500/20">
        <AyurAiIcon className="h-5 w-5" />
      </span>
      <div className="flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-charcoal-800/80 px-4 py-3 backdrop-blur-md">
        <span className="text-sm text-cream-400">AYUR AI is reflecting</span>
        <span className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-2 w-2 rounded-full bg-emerald-400"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </span>
      </div>
    </motion.div>
  )
}
