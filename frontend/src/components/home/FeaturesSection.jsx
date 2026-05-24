import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { homeFeatures } from '@/data/homeFeatures'
import { HOME_SECTIONS } from '@/utils/constants'
import { staggerContainer, staggerItem } from '@/animations/pageVariants'
import SectionHeading from './SectionHeading'

export default function FeaturesSection() {
  return (
    <section id={HOME_SECTIONS.FEATURES} className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/[0.03] to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Platform"
          title={
            <>
              Everything you need to{' '}
              <span className="text-gradient">level up wellness</span>
            </>
          }
          subtitle="Six powerful tools designed for how you actually live — track, eat, learn, and chat your way to balance."
        />

        <motion.div
          className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          {homeFeatures.map((feature) => (
            <motion.div key={feature.id} variants={staggerItem}>
              <Link to={feature.route} className="group block h-full">
                <motion.article
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className={`glass-panel-hover relative h-full overflow-hidden p-6 sm:p-7 ${feature.gradient} bg-gradient-to-br`}
                >
                  <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/5 blur-2xl transition-all group-hover:bg-emerald-500/10" />
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-charcoal-900/60 text-2xl ring-1 ring-white/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:ring-emerald-500/30">
                    {feature.icon}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-cream-50 sm:text-xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-300">{feature.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-emerald-400 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Explore <span aria-hidden>→</span>
                  </span>
                </motion.article>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
