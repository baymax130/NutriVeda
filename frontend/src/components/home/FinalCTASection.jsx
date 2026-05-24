import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui'
import { ROUTES, HOME_SECTIONS } from '@/utils/constants'

export default function FinalCTASection() {
  return (
    <section id={HOME_SECTIONS.CTA} className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative overflow-hidden rounded-[2rem] border border-white/[0.1] p-8 text-center sm:p-12 lg:p-16"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Animated gradient bg */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/30 via-charcoal-900 to-saffron-600/20" />
          <motion.div
            className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/30 blur-[100px]"
            animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-saffron-500/25 blur-[100px]"
            animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute inset-0 backdrop-blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="label-caps mb-4">Ready?</p>
            <h2 className="font-display text-3xl font-bold text-cream-50 sm:text-4xl lg:text-5xl">
              Start Your Wellness Journey
            </h2>
            <p className="body-muted mx-auto mt-5 max-w-lg text-lg">
              Join thousands discovering their dosha, eating smarter, and feeling balanced — your
              glow-up starts with one tap.
            </p>
            <Link to={ROUTES.SIGNUP} className="mt-10 inline-block">
              <Button size="lg" variant="gradient" glow className="min-w-[260px] text-base">
                Create free account →
              </Button>
            </Link>
            <p className="mt-6 text-sm text-cream-300/60">
              Already vibing with us?{' '}
              <Link to={ROUTES.LOGIN} className="text-emerald-400 hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
