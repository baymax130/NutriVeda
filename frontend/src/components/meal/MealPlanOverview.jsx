import { Card } from '@/components/ui'

export default function MealPlanOverview({
  title = 'Weekly overview',
  subtitle = 'Meal plan generation coming soon',
  description,
}) {
  return (
    <Card title={title} subtitle={subtitle}>
      <p className="text-sm text-gray-400">{description}</p>
    </Card>
  )
}
