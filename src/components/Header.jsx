import '../styles/Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="page-title">Dashboard</h1>
        <span className="page-subtitle">Welcome back, Jane! 👋</span>
      </div>

      <div className="header-right">
        {/* Search Bar */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search anything..."
            className="search-input"
          />
          <kbd className="search-shortcut">⌘K</kbd>
        </div>

        {/* Notification Bell */}
        <button className="icon-btn">
          🔔
          <span className="notif-badge">3</span>
        </button>

        {/* Theme Toggle */}
        <button className="icon-btn">🌙</button>

        {/* User Avatar */}
        <div className="header-avatar">JD</div>
      </div>
    </header>
  )
}

export default Header