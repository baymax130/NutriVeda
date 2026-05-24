import { Button, Spinner } from '@/components/ui'

export default function OnboardingNav({
  step,
  totalSteps,
  onBack,
  onNext,
  submitting,
  isLastStep,
}) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
      <Button
        type="button"
        variant="ghost"
        onClick={onBack}
        disabled={step === 1 || submitting}
        className={step === 1 ? 'invisible' : ''}
      >
        ← Previous
      </Button>
      <Button type="button" variant="gradient" glow onClick={onNext} disabled={submitting} className="min-w-[160px]">
        {submitting ? (
          <span className="flex items-center justify-center gap-2">
            <Spinner size="sm" /> Saving…
          </span>
        ) : isLastStep ? (
          'Complete setup →'
        ) : (
          'Continue →'
        )}
      </Button>
    </div>
  )
}
