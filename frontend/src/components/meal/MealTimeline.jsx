import MealSlotCard from './MealSlotCard'

const SLOTS = ['breakfast', 'lunch', 'dinner', 'snacks']

export default function MealTimeline({ plan }) {
  if (!plan) return null

  return (
    <section className="space-y-4">
      <h2 className="font-display text-xl font-semibold text-cream-50">Daily meal timeline</h2>
      <div className="relative space-y-4 before:absolute before:left-4 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-emerald-500/50 before:to-transparent sm:before:left-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {SLOTS.map((slot, i) => (
            <MealSlotCard
              key={slot}
              slot={slot}
              meal={plan[slot]}
              doshaType={plan.dosha_type}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
