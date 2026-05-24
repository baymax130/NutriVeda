import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

export default function StatCard({ label, value, trend, badgeVariant = 'primary' }) {
  return (
    <Card>
      <p className="text-sm text-gray-400">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold text-white">{value}</p>
      {trend && (
        <Badge variant={badgeVariant} className="mt-2">
          {trend}
        </Badge>
      )}
    </Card>
  )
}
