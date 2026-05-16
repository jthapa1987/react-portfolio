import React from 'react';

function Resume() {
  const proficiencies = {
    frontend: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Tailwind CSS'],
    backend: ['Node.js', 'Express.js', 'Python', 'PHP', 'REST APIs'],
    database: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'],
    tools: ['Git', 'GitHub', 'VS Code', 'Docker', 'AWS', 'Heroku']
  };

  return (
    <section className="resume">
      <h2 className="section-title" style={{ marginBottom: '30px', textAlign: 'center' }}>Resume</h2>
      
      <div className="resume-content">
        <div className="resume-download">
          <a 
            href="/resume-sample.pdf" 
            download="Lernantino_Resume.pdf"
            className="download-btn"
          >
            📄 Download Resume (PDF)
          </a>
        </div>
        
        <div className="proficiencies">
          <h3>Technical Proficiencies</h3>
          <div className="skills-list">
            <div className="skill-category">
              <h4>Front-End</h4>
              <ul>
                {proficiencies.frontend.map(skill => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
            
            <div className="skill-category">
              <h4>Back-End</h4>
              <ul>
                {proficiencies.backend.map(skill => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
            
            <div className="skill-category">
              <h4>Database</h4>
              <ul>
                {proficiencies.database.map(skill => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
            
            <div className="skill-category">
              <h4>Tools & Platforms</h4>
              <ul>
                {proficiencies.tools.map(skill => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;