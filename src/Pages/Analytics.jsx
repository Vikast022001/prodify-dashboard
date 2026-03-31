import React, { useState } from 'react';
import '../styles/Analytics.css'; 

const Analytics = () => {
  // 1. Yeh 'view' batayega ki abhi screen par kya dikh raha hai
  const [view, setView] = useState('admin'); 

  // 2. Teeno category ka alag-alag data
  const data = {
    admin: [
      { label: "Total Revenue", value: "$450,230" },
      { label: "Active Servers", value: "24/24" },
      { label: "Total Users", value: "12,450" }
    ],
    manager: [
      { label: "Team Velocity", value: "88 pts" },
      { label: "Pending Approvals", value: "7" },
      { label: "Active Sprints", value: "3" }
    ],
    teams: [
      { label: "Tasks Done", value: "1,200" },
      { label: "Code Quality", value: "94%" },
      { label: "Team Load", value: "78%" }
    ]
  };

  return (
    <div className="analytics-view">
      <h1>Analytics & Reports</h1>
      
      {/* View Badalne ke Buttons */}
      <div className="view-switcher">
        <button className={view === 'admin' ? 'active' : ''} onClick={() => setView('admin')}>Admin View</button>
        <button className={view === 'manager' ? 'active' : ''} onClick={() => setView('manager')}>Manager View</button>
        <button className={view === 'teams' ? 'active' : ''} onClick={() => setView('teams')}>All Teams</button>
      </div>

      {/* Cards jo change honge */}
      <div className="stats-grid">
        {data[view].map((item, index) => (
          <div key={index} className="stat-card card">
            <span className="stat-label">{item.label}</span>
            <span className="stat-value">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Analytics;