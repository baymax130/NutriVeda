import { motion } from 'framer-motion'
import { ayurvedaPillars } from '@/data/ayurvedaInfo'
import { HOME_SECTIONS } from '@/utils/constants'
import { staggerContainer, staggerItem } from '@/animations/pageVariants'
import SectionHeading from './SectionHeading'

export default function AyurvedaInfoSection() {
  return (
    <section id={HOME_SECTIONS.ABOUT} className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-saffron-500/[0.02] via-transparent to-teal-500/[0.03]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="About Ayurveda"
          title={
            <>
              Wellness rooted in <span className="text-gradient">ancient science</span>
            </>
          }
          subtitle="Four pillars that power Nutriveda — modern infographic energy, timeless Ayurvedic truth."
        />

        <motion.div
          className="relative"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Connector line — desktop */}
          <div className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent lg:block" />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {ayurvedaPillars.map((pillar, index) => (
              <motion.article
                key={pillar.id}
                variants={staggerItem}
                whileHover={{ y: -8 }}
                className="glass-panel-hover relative flex flex-col p-6 sm:p-7"
              >
                <div className="mb-4 flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-2xl ring-1 ring-white/10">
                    {pillar.icon}
                  </span>
                  <span className="font-display text-2xl font-bold text-emerald-400/80">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="mb-4">
                  <p className="font-display text-2xl font-bold text-gradient">{pillar.stat}</p>
                  <p className="text-xs uppercase tracking-wider text-cream-300/70">{pillar.statLabel}</p>
                </div>
                <h3 className="font-display text-lg font-semibold text-cream-50">{pillar.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-300">{pillar.desc}</p>
                <div className="mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-emerald-500 to-saffron-500" />
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
