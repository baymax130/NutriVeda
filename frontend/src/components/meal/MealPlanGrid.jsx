import { MealCard } from '@/components/cards'
import { capitalize } from '@/utils/formatters'

export default function MealPlanGrid({ meals = {} }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {Object.entries(meals).map(([meal, data]) => (
        <MealCard
          key={meal}
          mealType={capitalize(meal)}
          name={data.name}
          note={data.note}
        />
      ))}
    </div>
  )
}
