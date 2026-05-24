import { StatCard } from '@/components/cards'

export default function StatsGrid({ stats = [] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.label}
          label={stat.label}
          value={stat.value}
          trend={stat.trend}
          badgeVariant={stat.badgeVariant}
        />
      ))}
    </div>
  )
}
