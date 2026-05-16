import React from 'react';
import Navigation from './Navigation';

function Header({ currentSection, setCurrentSection }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>Lernantino</h1>
          <p>Full Stack Developer</p>
        </div>
        <Navigation currentSection={currentSection} setCurrentSection={setCurrentSection} />
      </div>
    </header>
  );
}

export default Header;