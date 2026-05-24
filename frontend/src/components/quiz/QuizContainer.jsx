import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui'
import QuizProgress from './QuizProgress'
import QuizQuestion from './QuizQuestion'
import QuizResult from './QuizResult'
import { doshas } from '@/data/doshaInfo'
import { quizQuestions } from '@/data/quizQuestions'

export default function QuizContainer() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)

  const current = quizQuestions[step]
  const isLast = step === quizQuestions.length - 1

  const selectOption = (index) => {
    const next = [...answers, index]
    setAnswers(next)
    if (isLast) {
      const counts = [0, 0, 0]
      next.forEach((a) => counts[a]++)
      const maxIndex = counts.indexOf(Math.max(...counts))
      setResult(doshas[maxIndex])
    } else {
      setStep((s) => s + 1)
    }
  }

  const reset = () => {
    setStep(0)
    setAnswers([])
    setResult(null)
  }

  return (
    <div className="mx-auto max-w-xl">
      <Card title="Dosha Quiz" subtitle="Discover your Ayurvedic constitution">
        {!result && (
          <QuizProgress current={step + 1} total={quizQuestions.length} />
        )}
        <AnimatePresence mode="wait">
          {result ? (
            <QuizResult key="result" dosha={result} onRetake={reset} />
          ) : (
            <QuizQuestion
              key={step}
              question={current.text}
              options={current.options}
              onSelect={selectOption}
            />
          )}
        </AnimatePresence>
      </Card>
    </div>
  )
}
