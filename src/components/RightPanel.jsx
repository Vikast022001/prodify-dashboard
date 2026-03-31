import '../styles/RightPanel.css'
import { activityFeed } from '../data/mockData'

const modelStats = [
  { label: 'Response Speed', value: 94, color: 'var(--accent)'    },
  { label: 'Accuracy',       value: 99, color: 'var(--primary)'   },
  { label: 'Load',           value: 42, color: 'var(--warning)'   },
]

function RightPanel() {
  return (
    <aside className="right-panel">

      {/* AI Model Status */}
      <div className="panel-card">
        <h3 className="panel-card-title">Model Status</h3>
        <div className="model-badge">
          <span className="model-badge-dot"></span>
          Prodify v3.1 — Active
        </div>
        {modelStats.map(stat => (
          <div key={stat.label} className="model-stat">
            <div className="model-stat-header">
              <span>{stat.label}</span>
              <span className="model-stat-val">{stat.value}%</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${stat.value}%`, background: stat.color }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="panel-card">
        <h3 className="panel-card-title">Recent Activity</h3>
        <ul className="activity-list">
          {activityFeed.map(item => (
            <li key={item.id} className="activity-item">
              <div className="activity-avatar">{item.avatar}</div>
              <div className="activity-info">
                <span className="activity-user">{item.user}</span>
                <span className="activity-action">{item.action}</span>
              </div>
              <span className="activity-time">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Quick Actions */}
      <div className="panel-card">
        <h3 className="panel-card-title">Quick Actions</h3>
        <div className="quick-actions">
          <button className="qa-btn primary">🚀 New Session</button>
          <button className="qa-btn">📤 Export Data</button>
          <button className="qa-btn">⚙️ Settings</button>
        </div>
      </div>

    </aside>
  )
}

export default RightPanel