import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/context/ToastContext'
import { doshaService } from '@/services/doshaService'
import { Button, Card, Spinner } from '@/components/ui'
import { authService } from '@/services/authService'
import QuizProgressBar from './QuizProgressBar'
import QuizQuestionCard from './QuizQuestionCard'
import DoshaResultScreen from './DoshaResultScreen'
import { ROUTES } from '@/utils/constants'

export default function DoshaQuizFlow() {
  const [phase, setPhase] = useState('loading') // loading | quiz | result
  const [questions, setQuestions] = useState([])
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [retaking, setRetaking] = useState(false)
  const { user, updateUser } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const loadData = useCallback(async () => {
    setPhase('loading')
    try {
      const [qRes, rRes] = await Promise.all([
        doshaService.getQuestions(),
        doshaService.getResult().catch((e) => {
          if (e.response?.status === 404) return null
          throw e
        }),
      ])

      setQuestions(qRes.data.questions || [])

      if (rRes?.data?.result) {
        setResult(rRes.data.result)
        setPhase('result')
      } else {
        setPhase('quiz')
        setStep(0)
        setAnswers([])
      }
    } catch {
      toast.error('Could not load dosha quiz')
      setPhase('quiz')
    }
  }, [toast])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleSelect = (optionIndex) => {
    const nextAnswers = [...answers, optionIndex]
    setAnswers(nextAnswers)

    if (step >= questions.length - 1) {
      submitQuiz(nextAnswers)
    } else {
      setStep((s) => s + 1)
    }
  }

  const submitQuiz = async (finalAnswers) => {
    setSubmitting(true)
    try {
      const { data } = await doshaService.submitQuiz(finalAnswers)
      setResult(data.result)
      if (data.user) {
        updateUser(data.user)
      } else {
        try {
          const { data: meData } = await authService.getProfile()
          if (meData?.user) updateUser({ ...meData.user, dosha: data.result.dominant_dosha })
        } catch {
          if (user) updateUser({ ...user, dosha: data.result.dominant_dosha })
        }
      }
      toast.success('Dosha analysis complete!')
      setPhase('result')
      setTimeout(() => navigate(ROUTES.MEAL_PLAN, { replace: true }), 2500)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit quiz')
      setAnswers((a) => a.slice(0, -1))
    } finally {
      setSubmitting(false)
    }
  }

  const handleRetake = async () => {
    setRetaking(true)
    try {
      await doshaService.retakeQuiz()
      setResult(null)
      setStep(0)
      setAnswers([])
      setPhase('quiz')
      toast.info('Previous result cleared — good luck!')
    } catch {
      toast.error('Could not reset quiz')
    } finally {
      setRetaking(false)
    }
  }

  if (phase === 'loading') {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
        <Spinner size="lg" />
        <p className="text-sm text-cream-300">Loading your dosha assessment…</p>
      </div>
    )
  }

  const current = questions[step]
  const total = questions.length

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8 text-center sm:text-left">
        <p className="label-caps">Dosha assessment</p>
        <h1 className="heading-lg mt-1">
          Discover your <span className="text-gradient">Ayurvedic type</span>
        </h1>
        <p className="body-muted mt-2">
          15 questions · weighted scoring · personalized wellness insights
        </p>
      </div>

      {phase === 'result' && result ? (
        <DoshaResultScreen
          result={result}
          onRetake={handleRetake}
          retaking={retaking}
          showContinue
        />
      ) : (
        <Card className="relative overflow-hidden" glow>
          {submitting && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-charcoal-950/80 backdrop-blur-sm">
              <Spinner size="lg" />
              <p className="text-sm font-medium text-cream-200">Analyzing your constitution…</p>
            </div>
          )}

          <QuizProgressBar current={step + 1} total={total} />

          <AnimatePresence mode="wait">
            {current && (
              <QuizQuestionCard
                key={current.id}
                questionNumber={step + 1}
                question={current.text}
                options={current.options}
                onSelect={handleSelect}
              />
            )}
          </AnimatePresence>

          {step > 0 && !submitting && (
            <Button
              variant="ghost"
              className="mt-6"
              onClick={() => {
                setStep((s) => s - 1)
                setAnswers((a) => a.slice(0, -1))
              }}
            >
              ← Previous question
            </Button>
          )}
        </Card>
      )}
    </div>
  )
}
