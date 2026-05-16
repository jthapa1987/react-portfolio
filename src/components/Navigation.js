import React from 'react';

function Navigation({ currentSection, setCurrentSection }) {
  const sections = ['About', 'Portfolio', 'Contact', 'Resume'];

  return (
    <nav className="nav">
      {sections.map((section) => (
        <div
          key={section}
          className={`nav-link ${currentSection === section ? 'active' : ''}`}
          onClick={() => setCurrentSection(section)}
        >
          {section}
        </div>
      ))}
    </nav>
  );
}

export default Navigation;