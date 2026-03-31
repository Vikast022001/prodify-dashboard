const projects = [
  { name: "AI Chatbot", start: "2023-01-01", end: "2023-06-01", stage: "Working" },
  { name: "Data Engine", start: "2023-03-15", end: "2023-09-10", stage: "Review" }
];

const ProjectGrid = () => (
  <div className="project-grid">
    {projects.map((proj, index) => (
      <div key={index} className="project-card">
        <h3>{proj.name}</h3>
        <p>Timeline: {proj.start} to {proj.end}</p>
        <span className="badge">{proj.stage}</span>
        
        <div className="team-buttons">
          {/* Clicking these will show the specific person's project details */}
          <button onClick={() => showPersonDetails('Manager')}>Manager</button>
          <button onClick={() => showPersonDetails('Dev')}>Developer</button>
        </div>
      </div>
    ))}
  </div>
);