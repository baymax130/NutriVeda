import { motion } from 'framer-motion'
import { SETUP_STEPS } from '@/data/profileOptions'

export default function OnboardingProgress({ currentStep, percent }) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-medium text-cream-200">
          Step {currentStep} of {SETUP_STEPS.length}
        </span>
        <span className="font-semibold text-emerald-400">{percent}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-charcoal-700/80">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-saffron-500"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <div className="mt-4 hidden gap-2 sm:grid sm:grid-cols-4">
        {SETUP_STEPS.map((step) => (
          <div
            key={step.id}
            className={`rounded-xl border px-2 py-2 text-center transition-colors ${
              step.id === currentStep
                ? 'border-emerald-500/40 bg-emerald-500/10'
                : step.id < currentStep
                  ? 'border-teal-500/20 bg-teal-500/5 text-cream-300'
                  : 'border-white/[0.06] text-cream-300/50'
            }`}
          >
            <p className="text-xs font-semibold">{step.title}</p>
            <p className="hidden text-[10px] text-cream-300/60 lg:block">{step.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
