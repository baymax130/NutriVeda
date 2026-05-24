import Card from '@/components/ui/Card'
import { Badge } from '@/components/ui'

export default function FoodCard({
  food_name,
  name,
  ayurvedic_nature,
  digestion_effect,
  benefits,
  suitable_for,
  avoid_for,
  category,
  calories,
}) {
  const title = food_name || name

  return (
    <Card title={title}>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {category && <Badge variant="accent">{category}</Badge>}
        {calories != null && <Badge variant="default">{calories} kcal</Badge>}
      </div>
      <dl className="space-y-2 text-sm">
        {ayurvedic_nature && (
          <div>
            <dt className="text-cream-500">Ayurvedic nature</dt>
            <dd className="text-cream-200">{ayurvedic_nature}</dd>
          </div>
        )}
        {digestion_effect && (
          <div>
            <dt className="text-cream-500">Digestion</dt>
            <dd className="text-cream-200">{digestion_effect}</dd>
          </div>
        )}
        {suitable_for && (
          <div>
            <dt className="text-cream-500">Suitable for</dt>
            <dd className="text-emerald-400/90">{suitable_for}</dd>
          </div>
        )}
        {avoid_for && (
          <div>
            <dt className="text-cream-500">Limit for</dt>
            <dd className="text-orange-300/80">{avoid_for}</dd>
          </div>
        )}
      </dl>
      {benefits && <p className="mt-3 text-xs leading-relaxed text-cream-400">{benefits}</p>}
    </Card>
  )
}
