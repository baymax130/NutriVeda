import { Button } from '@/components/ui'

export default function MealPlanActions({
  onGenerate,
  onRegenerate,
  onSave,
  generating,
  hasPlan,
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {!hasPlan ? (
        <Button variant="gradient" glow onClick={onGenerate} disabled={generating}>
          {generating ? 'Generating…' : 'Generate Plan'}
        </Button>
      ) : (
        <>
          <Button variant="gradient" glow onClick={onRegenerate} disabled={generating}>
            {generating ? 'Regenerating…' : 'Regenerate Plan'}
          </Button>
          {onSave && (
            <Button variant="outline" onClick={onSave} disabled={generating}>
              Save & View Dashboard
            </Button>
          )}
        </>
      )}
    </div>
  )
}
