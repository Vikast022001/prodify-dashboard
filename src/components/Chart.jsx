import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import { chartData } from '../data/mockData'
import '../styles/Chart.css'

// Custom Tooltip — what shows when you hover on chart
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="chart-tooltip">
        <div className="tooltip-label">{label}</div>
        <div className="tooltip-value">
          {payload[0].value.toLocaleString()} queries
        </div>
      </div>
    )
  }
  return null
}

function Chart() {
  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <div>
          <h3 className="chart-title">Query Volume</h3>
          <p className="chart-subtitle">This week — daily breakdown</p>
        </div>
        <div className="chart-legend">
          <span className="legend-dot purple"></span>
          <span>Queries</span>
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="queryGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"   stopColor="#7c6bff" stopOpacity={0.3}/>
                <stop offset="95%"  stopColor="#7c6bff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2d3e" />
            <XAxis
              dataKey="day"
              tick={{ fill: '#5a5e72', fontSize: 12 }}
              axisLine={{ stroke: '#2a2d3e' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#5a5e72', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="queries"
              stroke="#7c6bff"
              strokeWidth={2.5}
              fill="url(#queryGrad)"
              dot={{ fill: '#7c6bff', r: 4 }}
              activeDot={{ r: 6, fill: '#9d8fff' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Chart