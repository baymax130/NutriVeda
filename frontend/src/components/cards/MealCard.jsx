import Card from '@/components/ui/Card'

export default function MealCard({ mealType, name, note }) {
  return (
    <Card title={mealType}>
      <p className="font-medium text-white">{name}</p>
      {note && <p className="mt-2 text-sm text-primary-400">{note}</p>}
    </Card>
  )
}
