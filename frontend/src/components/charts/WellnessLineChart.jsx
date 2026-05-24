import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { chartTooltipStyle, chartGridStroke, chartAxisStroke } from './ChartTooltip'

export default function WellnessLineChart({
  data,
  dataKey = 'points',
  height = 220,
  color = '#34d399',
  yDomain = ['auto', 'auto'],
}) {
  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartGridStroke} />
          <XAxis dataKey="day" stroke={chartAxisStroke} fontSize={12} />
          <YAxis stroke={chartAxisStroke} fontSize={12} domain={yDomain} />
          <Tooltip contentStyle={chartTooltipStyle} />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
            dot={{ fill: color, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
