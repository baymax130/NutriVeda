import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { doshas } from '@/data/doshaInfo'
import { HOME_SECTIONS } from '@/utils/constants'
import SectionHeading from './SectionHeading'

const detailKeys = [
  { key: 'traits', label: 'Personality', icon: '✦' },
  { key: 'foodNature', label: 'Food nature', icon: '🥗' },
  { key: 'imbalance', label: 'Imbalance signs', icon: '⚡' },
  { key: 'lifestyle', label: 'Lifestyle', icon: '🌅' },
]

export default function DoshaSection() {
  const [active, setActive] = useState(doshas[0].id)
  const selected = doshas.find((d) => d.id === active) || doshas[0]

  return (
    <section id={HOME_SECTIONS.DOSHAS} className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Doshas"
          title={
            <>
              Know your <span className="text-gradient-warm">energy type</span>
            </>
          }
          subtitle="Tap each dosha to explore traits, foods, imbalances & lifestyle tips — your blueprint for balance."
        />

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {doshas.map((dosha) => (
            <motion.button
              key={dosha.id}
              type="button"
              onClick={() => setActive(dosha.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className={`rounded-2xl border px-5 py-3 text-sm font-semibold transition-all duration-300 sm:px-6 sm:py-3.5 ${
                active === dosha.id
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400 shadow-lg shadow-emerald-500/10'
                  : 'border-white/[0.08] bg-charcoal-800/50 text-cream-300 hover:border-white/15 hover:text-cream-50'
              }`}
            >
              <span className="mr-2">{dosha.emoji}</span>
              {dosha.name}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            <div className={`glass-panel overflow-hidden glow-emerald ${selected.glow}`}>
              <div className={`h-1.5 bg-gradient-to-r ${selected.color}`} />
              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-charcoal-900/80 text-4xl ring-1 ring-white/10">
                      {selected.emoji}
                    </span>
                    <div>
                      <h3 className="font-display text-3xl font-bold text-cream-50">{selected.name}</h3>
                      <p className="text-teal-400">{selected.element}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {selected.traits.map((trait) => (
                      <span
                        key={trait}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-cream-200"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {detailKeys.slice(1).map((item, i) => (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="rounded-2xl border border-white/[0.06] bg-charcoal-900/50 p-4 backdrop-blur-sm"
                    >
                      <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        <span>{item.icon}</span> {item.label}
                      </p>
                      <p className="text-sm leading-relaxed text-cream-300">{selected[item.key]}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:hidden">
          {doshas.map((dosha) => (
            <button
              key={dosha.id}
              type="button"
              onClick={() => setActive(dosha.id)}
              className={`glass-panel p-4 text-left transition-all ${
                active === dosha.id ? 'ring-2 ring-emerald-500/40' : ''
              }`}
            >
              <span className="text-2xl">{dosha.emoji}</span>
              <p className="mt-2 font-display font-semibold text-cream-50">{dosha.name}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
