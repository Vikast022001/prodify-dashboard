import '../styles/StatsCards.css'

// Data for each stat card
const stats = [
  {
    id: 1,
    label: 'Total Queries',
    value: '124,890',
    change: '+12.5%',
    trend: 'up',
    icon: '💬',
    color: 'purple',
  },
  {
    id: 2,
    label: 'Accuracy Rate',
    value: '98.7%',
    change: '+2.1%',
    trend: 'up',
    icon: '🎯',
    color: 'green',
  },
  {
    id: 3,
    label: 'Active Users',
    value: '3,241',
    change: '-0.8%',
    trend: 'down',
    icon: '👥',
    color: 'blue',
  },
  {
    id: 4,
    label: 'System Uptime',
    value: '99.99%',
    change: '+0.01%',
    trend: 'up',
    icon: '⚡',
    color: 'orange',
  },
]

function StatCard({ label, value, change, trend, icon, color }) {
  return (
    <div className={`stat-card stat-card--${color}`}>
      <div className="stat-header">
        <span className="stat-label">{label}</span>
        <div className="stat-icon">{icon}</div>
      </div>
      <div className="stat-value">{value}</div>
      <div className={`stat-change ${trend === 'up' ? 'up' : 'down'}`}>
        <span>{trend === 'up' ? '↑' : '↓'}</span>
        {change} <span className="change-period">vs last week</span>
      </div>
    </div>
  )
}

function StatsCards() {
  return (
    <div className="stats-grid">
      {stats.map(stat => (
        <StatCard key={stat.id} {...stat} />
      ))}
    </div>
  )
}

export default StatsCards