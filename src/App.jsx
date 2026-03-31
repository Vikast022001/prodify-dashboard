import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header'
import RightPanel from './components/RightPanel'
import DashboardPage from './Pages/DashboardPage';
import Analytics from './Pages/Analytics'
import ChatPage from './Pages/ChatPage'
import SettingsPage from './Pages/SettingsPage'



function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Header />

        <div className="content-area">
          <Routes>
            <Route path="/"          element={<DashboardPage />} />
            <Route path="/chat"      element={<ChatPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings"  element={<SettingsPage />} />
            <Route path="*" element={<DashboardPage />} />
          </Routes>

          <RightPanel />
        </div>
      </div>
    </div>
    
  )
}

export default App