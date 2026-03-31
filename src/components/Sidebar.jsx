import { NavLink } from 'react-router-dom'
import '../styles/Sidebar.css'

// 1. UPDATED ARRAY: Added new buttons and unique paths to fix the bug
// src/components/Sidebar.jsx
// src/components/Sidebar.jsx
const navItems = [
  { id: 'home', icon: '🏠', label: 'Home', path: '/' },
  { id: 'tasks', icon: '✅', label: 'My Tasks', path: '/tasks' },
  { id: 'calendar', icon: '📅', label: 'Calendar', path: '/calendar' },
  { id: 'inbox', icon: '📥', label: 'Inbox', path: '/inbox' },
  { id: 'chat',      icon: '💬', label: 'AI Chat',   path: '/chat' },
  { id: 'projects', icon: '📁', label: 'My Projects', path: '/projects' },
  { id: 'reports', icon: '📈', label: 'Reports', path: '/reports' },
  { id: 'analytics', icon: '📊', label: 'Analytics', path: '/analytics' },
  { id: 'models',    icon: '🤖', label: 'Models',    path: '/models' },    // Unique path
  { id: 'history',   icon: '📋', label: 'History',   path: '/history' },   // Unique path
  { id: 'settings',  icon: '⚙️', label: 'Settings',  path: '/settings' },

];

function Sidebar() {
  
  // 2. THE BUG FIX: Function to stop event bubbling
  const handleItemClick = (e) => {
    // This stops the click from triggering multiple things at once
    e.stopPropagation();
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">✦</div>
        <div>
          <div className="logo-name">Prodify</div>
          <div className="logo-sub">AI Assistant</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-label">MAIN MENU</div>
        <ul>
          {navItems.map(item => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                // If path is '/' it is only active on the exact home page
                end={item.path === '/'} 
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                // 3. APPLY BUG FIX HERE
                onClick={handleItemClick}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-user">
        <div className="user-avatar">JD</div>
        <div className="user-info">
          <div className="user-name">Jane Doe</div>
          <div className="user-role">Admin</div>
        </div>
        <button className="user-menu-btn" onClick={(e) => e.stopPropagation()}>⋯</button>
      </div>
    </aside>
  )
}

export default Sidebar