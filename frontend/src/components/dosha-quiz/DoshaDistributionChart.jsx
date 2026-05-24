import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { chartTooltipStyle } from '@/components/charts/ChartTooltip'

const COLORS = {
  vata: '#38bdf8',
  pitta: '#fb923c',
  kapha: '#34d399',
}

export default function DoshaDistributionChart({ distribution = {} }) {
  const data = [
    { name: 'Vata', value: distribution.vata ?? 0, color: COLORS.vata },
    { name: 'Pitta', value: distribution.pitta ?? 0, color: COLORS.pitta },
    { name: 'Kapha', value: distribution.kapha ?? 0, color: COLORS.kapha },
  ]

  return (
    <div className="h-64 w-full sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={4}
            dataKey="value"
            stroke="transparent"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={chartTooltipStyle}
            formatter={(value) => [`${value}%`, 'Share']}
          />
          <Legend
            wrapperStyle={{ color: '#c8c8c0', fontSize: 12 }}
            formatter={(value) => <span className="text-cream-300">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
