import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="social-links">
          <a href="https://github.com/lernantino" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/lernantino" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://stackoverflow.com/users/lernantino" target="_blank" rel="noopener noreferrer">
            Stack Overflow
          </a>
        </div>
        <div className="copyright">
          <p>&copy; 2024 Lernantino. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;