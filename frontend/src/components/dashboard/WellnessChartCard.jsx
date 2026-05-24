import { Card } from '@/components/ui'
import { WellnessBarChart } from '@/components/charts'
import ChartEmptyState from '@/components/charts/ChartEmptyState'

function hasChartActivity(data, keys = ['score', 'points', 'meals']) {
  if (!data?.length) return false
  return data.some((row) => keys.some((k) => Number(row[k]) !== 0))
}

export default function WellnessChartCard({
  data,
  dataKey = 'score',
  title = 'Weekly Wellness Score',
  subtitle,
  emptyMessage,
  yDomain,
}) {
  const active = hasChartActivity(data, [dataKey, 'meals', 'points', 'hydration'])

  return (
    <Card title={title} subtitle={subtitle}>
      {active ? (
        <WellnessBarChart data={data} dataKey={dataKey} yDomain={yDomain} />
      ) : (
        <ChartEmptyState message={emptyMessage} />
      )}
    </Card>
  )
}
