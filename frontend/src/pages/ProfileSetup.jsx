import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/context/ToastContext'
import { AppShell, FloatingOrbs } from '@/components/ui'
import {
  OnboardingProgress,
  OnboardingNav,
  BasicInfoStep,
  LifestyleStep,
  FoodPreferencesStep,
  WellnessStep,
} from '@/components/profile-setup'
import { SETUP_STEPS } from '@/data/profileOptions'
import { ROUTES } from '@/utils/constants'
import { INITIAL_PROFILE_FORM, validateProfileStep } from '@/utils/profileValidation'

const stepComponents = {
  1: BasicInfoStep,
  2: LifestyleStep,
  3: FoodPreferencesStep,
  4: WellnessStep,
}

const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
}

export default function ProfileSetup() {
  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState(1)
  const [form, setForm] = useState(INITIAL_PROFILE_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const { user, completeProfileSetup } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const totalSteps = SETUP_STEPS.length
  const percent = Math.round((step / totalSteps) * 100)
  const StepComponent = stepComponents[step]

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const goNext = async () => {
    const stepErrors = validateProfileStep(step, form)
    if (Object.keys(stepErrors).length) {
      setErrors(stepErrors)
      toast.error('Please fix the highlighted fields')
      return
    }

    if (step < totalSteps) {
      setDirection(1)
      setStep((s) => s + 1)
      return
    }

    setSubmitting(true)
    try {
      await completeProfileSetup(form)
      toast.success('Profile saved! Time to discover your dosha.')
      navigate(ROUTES.DOSHA_QUIZ, { replace: true })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save profile')
    } finally {
      setSubmitting(false)
    }
  }

  const goBack = () => {
    if (step > 1) {
      setDirection(-1)
      setStep((s) => s - 1)
    }
  }

  const currentMeta = SETUP_STEPS[step - 1]

  return (
    <AppShell gradient="animated">
      <FloatingOrbs />
      <div className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel relative w-full max-w-2xl overflow-hidden p-6 sm:p-10"
        >
          <p className="label-caps">Profile setup</p>
          <h1 className="heading-lg mt-2">
            Hey {user?.name?.split(' ')[0] || 'there'},{' '}
            <span className="text-gradient">let&apos;s personalize</span>
          </h1>
          <p className="body-muted mt-2 text-sm sm:text-base">
            {currentMeta.subtitle} — help Nutriveda tailor meals, insights & your dashboard.
          </p>

          <OnboardingProgress currentStep={step} percent={percent} />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="mb-5 font-display text-lg font-semibold text-cream-50">
                {currentMeta.title}
              </h2>
              <StepComponent form={form} errors={errors} onChange={handleChange} />
            </motion.div>
          </AnimatePresence>

          <OnboardingNav
            step={step}
            totalSteps={totalSteps}
            onBack={goBack}
            onNext={goNext}
            submitting={submitting}
            isLastStep={step === totalSteps}
          />
        </motion.div>
      </div>
    </AppShell>
  )
}
