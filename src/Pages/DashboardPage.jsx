import { useState } from 'react';
import StatsCards from '../components/StatsCards';
import Chart from '../components/Chart';
import ChatPanel from '../components/ChatPanel';
import '../styles/Dashboard.css';

function DashboardPage() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', text: 'Hello! How can I help you today?', time: '10:00 AM' }
  ]);
  
  // State for Modal
  const [selectedPerson, setSelectedPerson] = useState(null);

  const projects = [
    { id: 1, name: "AI Chat Interface", start: "Oct 01", end: "Dec 15", stage: "Working", manager: "Sarah Connor", dev: "John Doe" },
    { id: 2, name: "Mobile App Redesign", start: "Nov 10", end: "Jan 20", stage: "Review", manager: "Mike Ross", dev: "Harvey Specter" },
    { id: 3, name: "Cloud Integration", start: "Jan 05", end: "Mar 30", stage: "Working", manager: "Emma Stone", dev: "Ryan Gosling" },
  ];

  const handleSend = (text) => {
    const userMsg = { id: messages.length + 1, role: 'user', text, time: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) };
    setMessages(prev => [...prev, userMsg]);
    setTimeout(() => {
      setMessages(prev => [...prev, { id: prev.length + 1, role: 'assistant', text: 'Got it! I am on it.', time: new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) }]);
    }, 1000);
  };

  return (
    <div className="dashboard-content">
      <div className="left-column">
        <StatsCards />
        
        {/* Project Section */}
        <div className="projects-container">
          <h2 style={{margin: '20px 0', color: 'white'}}>My Projects</h2>
          <div className="projects-grid">
            {projects.map((proj) => (
              <div key={proj.id} className="project-card card">
                <h4>{proj.name}</h4>
                <p>Timeline: {proj.start} - {proj.end}</p>
                <div className="status-badge">{proj.stage}</div>
                <div className="team-buttons">
                  <button onClick={() => setSelectedPerson({name: proj.manager, role: 'Manager'})}>Manager</button>
                  <button onClick={() => setSelectedPerson({name: proj.dev, role: 'Developer'})}>Dev</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Chart />
      </div>

      <div className="right-column">
        <ChatPanel messages={messages} onSend={handleSend} />
      </div>

      {/* Details Modal */}
      {selectedPerson && (
        <div className="modal-overlay" onClick={() => setSelectedPerson(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>{selectedPerson.role} Info</h3>
            <p>Name: {selectedPerson.name}</p>
            <button onClick={() => setSelectedPerson(null)} className="close-btn">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardPage;