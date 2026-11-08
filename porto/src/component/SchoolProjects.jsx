import React, { useState } from "react";
import { portfolioProjects } from "../data/portfolioData";
import ProjectCard from "./ProjectCard";
import "../views/css/ProjectCard.css";
import "../views/css/SchoolProjects.css";

const SchoolProjects = () => {
  const [projects] = useState(() =>
    Array.isArray(portfolioProjects) ? portfolioProjects : []
  );

  return (
    <section className="projects-container" aria-labelledby="projects-heading">
      <header className="projects-hero-card">
        <div className="projects-hero-meta">
          <span className="bento-section-label">01 // PORTFOLIO &amp; REALISATIES</span>
          <span className="projects-count-badge">
            {projects.length} Projecten
          </span>
        </div>
        <h1 id="projects-heading" className="projects-title">
          Software &amp; Engineering Projecten
        </h1>
        <p className="projects-subtitle">
          Een selectie van gerealiseerde full-stack applicaties, cloud-migraties,
          IoT-systemen en procesanalyses. Elk project combineert schaalbare
          architectuur met concrete praktijkwaarde.
        </p>
      </header>

      {projects.length > 0 ? (
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              code={project.code}
              category={project.category}
              title={project.title}
              summary={project.summary}
              technologies={project.technologies}
              link={project.link}
              githubUrl={project.githubUrl}
              docUrl={project.docUrl}
              docLabel={project.docLabel}
            />
          ))}
        </div>
      ) : (
        <div className="empty-message">
          Geen projecten beschikbaar op dit moment.
        </div>
      )}
    </section>
  );
};

export default SchoolProjects;
