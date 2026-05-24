import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { chartTooltipStyle, chartGridStroke, chartAxisStroke, chartBarFill } from './ChartTooltip'

export default function WellnessBarChart({
  data,
  dataKey = 'score',
  height = 256,
  yDomain = ['auto', 'auto'],
}) {
  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartGridStroke} />
          <XAxis dataKey="day" stroke={chartAxisStroke} fontSize={12} />
          <YAxis stroke={chartAxisStroke} fontSize={12} domain={yDomain} />
          <Tooltip contentStyle={chartTooltipStyle} />
          <Bar dataKey={dataKey} fill={chartBarFill} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
