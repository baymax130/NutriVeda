import { motion } from 'framer-motion'
import { testimonials } from '@/data/testimonials'
import { HOME_SECTIONS } from '@/utils/constants'
import { staggerContainer, staggerItem } from '@/animations/pageVariants'
import SectionHeading from './SectionHeading'

export default function TestimonialsSection() {
  return (
    <section id={HOME_SECTIONS.TESTIMONIALS} className="relative py-20 sm:py-28">
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/[0.04] to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Community"
          title={
            <>
              Loved by the <span className="text-gradient-warm">wellness generation</span>
            </>
          }
          subtitle="Real stories from people who traded clinic vibes for something that actually slaps."
        />

        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((t) => (
            <motion.blockquote
              key={t.id}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              className="glass-panel-hover flex h-full flex-col p-6 sm:p-8"
            >
              <div className="mb-4 flex gap-1 text-saffron-400">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} aria-hidden>
                    ★
                  </span>
                ))}
              </div>
              <p className="flex-1 text-base leading-relaxed text-cream-200">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-6 flex items-center gap-4 border-t border-white/[0.06] pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 font-display text-sm font-bold text-charcoal-950">
                  {t.avatar}
                </div>
                <div>
                  <cite className="not-italic font-semibold text-cream-50">{t.name}</cite>
                  <p className="text-sm text-cream-300">{t.role}</p>
                  <p className="mt-0.5 text-xs text-emerald-400">{t.dosha} dosha</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
