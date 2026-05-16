import React from 'react';

function Project({ project }) {
  return (
    <div className="project-card">
      <div className="project-image">
        <img src={project.image} alt={project.title} />
      </div>
      <div className="project-info">
        <h3>{project.title}</h3>
        <div className="project-links">
          <a href={project.deployedLink} target="_blank" rel="noopener noreferrer">
            Deployed App
          </a>
          <a href={project.repoLink} target="_blank" rel="noopener noreferrer">
            GitHub Repo
          </a>
        </div>
      </div>
    </div>
  );
}

export default Project;