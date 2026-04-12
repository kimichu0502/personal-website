import React from 'react';
import experiences from '../../data/experiences';
import featuredProjects from '../../data/featuredProjects';

function Experience() {
  return (
    <section className="experience-section">
      <header className="experience-header">
        <h2>Experience & projects</h2>
        <p>Selected builds, professional roles, teaching, and community work.</p>
      </header>

      <div className="experience-featured-block">
        <h3 className="experience-subheading">Featured projects</h3>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <article
              key={project.name}
              className="preview-card project-card featured-project-card"
            >
              <h3>{project.name}</h3>
              <p className="preview-meta">{project.detail}</p>
              <p>{project.blurb}</p>
            </article>
          ))}
        </div>
      </div>

      <h3 className="experience-subheading">Roles & experience</h3>
      <div className="experience-list">
        {experiences.map((item) => (
          <article className="experience-item" key={item.title}>
            <h3>{item.title}</h3>
            <div className="experience-meta">
              <p>{item.organization}</p>
              <p>{item.period}</p>
            </div>
            <div className="experience-details">
              {item.details.map((detail) => (
                <p key={detail}>{detail}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
