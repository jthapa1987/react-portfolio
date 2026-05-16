import React from 'react';
import Project from './Project';

const projects = [
  {
    id: 1,
    title: 'Weather Dashboard',
    image: 'https://via.placeholder.com/400x200/0077b6/ffffff?text=Weather+Dashboard',
    deployedLink: 'https://example.com/weather-dashboard',
    repoLink: 'https://github.com/lernantino/weather-dashboard'
  },
  {
    id: 2,
    title: 'Task Manager Pro',
    image: 'https://via.placeholder.com/400x200/00b4d8/ffffff?text=Task+Manager',
    deployedLink: 'https://example.com/task-manager',
    repoLink: 'https://github.com/lernantino/task-manager'
  },
  {
    id: 3,
    title: 'E-Commerce Backend',
    image: 'https://via.placeholder.com/400x200/1a1a2e/ffffff?text=E-Commerce',
    deployedLink: 'https://example.com/ecommerce',
    repoLink: 'https://github.com/lernantino/ecommerce-backend'
  },
  {
    id: 4,
    title: 'Social Network API',
    image: 'https://via.placeholder.com/400x200/16213e/ffffff?text=Social+Network',
    deployedLink: 'https://example.com/social-network',
    repoLink: 'https://github.com/lernantino/social-network-api'
  },
  {
    id: 5,
    title: 'Note Taker',
    image: 'https://via.placeholder.com/400x200/0077b6/ffffff?text=Note+Taker',
    deployedLink: 'https://example.com/note-taker',
    repoLink: 'https://github.com/lernantino/note-taker'
  },
  {
    id: 6,
    title: 'Team Profile Generator',
    image: 'https://via.placeholder.com/400x200/00b4d8/ffffff?text=Team+Profile',
    deployedLink: 'https://example.com/team-profile',
    repoLink: 'https://github.com/lernantino/team-profile-generator'
  }
];

function Portfolio() {
  return (
    <section className="portfolio">
      <h2 className="section-title" style={{ marginBottom: '30px' }}>Portfolio</h2>
      <div className="projects-grid">
        {projects.map(project => (
          <Project key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Portfolio;