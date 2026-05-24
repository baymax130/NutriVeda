import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { useScrollTo } from '@/hooks/useScrollTo'
import { ROUTES, HOME_SECTIONS } from '@/utils/constants'
import FloatingAyurvedaVisuals from './FloatingAyurvedaVisuals'

const headingWords = ['Personalized', 'Ayurveda', 'for', 'your', 'vibe']

export default function HeroSection() {
  const scrollTo = useScrollTo()
  const { isAuthenticated } = useAuth()
  const doshaRoute = isAuthenticated ? ROUTES.DOSHA_QUIZ : ROUTES.SIGNUP

  return (
    <section
      id={HOME_SECTIONS.HERO}
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-16 sm:py-20 lg:min-h-screen lg:py-24"
    >
      <FloatingAyurvedaVisuals />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center lg:max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Futuristic Ayurveda · Powered by AI
            </span>
          </motion.div>

          <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.08] tracking-tight text-cream-50 sm:text-6xl lg:text-7xl xl:text-8xl">
            {headingWords.map((word, i) => (
              <motion.span
                key={word + i}
                className={`mr-[0.25em] inline-block last:mr-0 ${
                  i === 1 ? 'text-gradient' : i === 4 ? 'text-gradient-warm' : ''
                }`}
                initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  delay: 0.15 + i * 0.08,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="body-muted mx-auto mt-8 max-w-2xl text-lg sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
          >
            Ancient wisdom meets AI precision. Discover your dosha, eat in sync with your body,
            and build a wellness routine that feels like you — not a prescription pad.
          </motion.p>

          <motion.div
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <Link to={doshaRoute} className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="gradient"
                glow
                className="relative w-full min-w-[220px] overflow-visible sm:min-w-[260px]"
              >
                <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-500/40 via-teal-500/30 to-saffron-500/40 blur-lg" />
                <span className="relative">Know Your Dosha Type</span>
              </Button>
            </Link>
            <Button
              size="lg"
              variant="secondary"
              className="w-full min-w-[220px] sm:w-auto sm:min-w-[200px]"
              onClick={() => scrollTo(HOME_SECTIONS.FEATURES)}
            >
              Explore Features
            </Button>
          </motion.div>

          <motion.div
            className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-cream-300/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {['No credit card', '2 min dosha quiz', 'Gen-Z approved UI'].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="text-emerald-400">✓</span> {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <button
          type="button"
          onClick={() => scrollTo(HOME_SECTIONS.FEATURES)}
          className="flex flex-col items-center gap-2 text-cream-300/50 transition-colors hover:text-emerald-400"
          aria-label="Scroll to features"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <span className="text-lg">↓</span>
        </button>
      </motion.div>
    </section>
  )
}
