import React from "react";
import { trackEvent } from "../utils/analytics";
import "../views/css/ProjectCard.css";

const ProjectCard = ({
  code,
  category,
  title,
  summary,
  technologies = [],
  link,
  githubUrl,
  docUrl,
  docLabel,
}) => {
  const hasActions = Boolean(githubUrl || link || docUrl);

  const handleProjectClick = (actionType, targetUrl) => {
    trackEvent("project_click", {
      project_code: code || "",
      project_title: title,
      project_category: category || "",
      action_type: actionType,
      target_url: targetUrl,
    });
  };

  return (
    <article className="project-card">
      <div className="project-content">
        {(code || category) && (
          <div className="project-meta">
            <span className="project-section-label">
              {code && category
                ? `${code} // ${category}`
                : code || category}
            </span>
          </div>
        )}

        <h3 className="project-title">{title}</h3>

        <p className="project-summary">{summary}</p>

        {technologies && technologies.length > 0 && (
          <ul className="tech-chips-container" aria-label={`Technologieën voor ${title}`}>
            {technologies.map((tech, index) => (
              <li key={index} className="tech-chip">
                {tech}
              </li>
            ))}
          </ul>
        )}

        {hasActions && (
          <div className="project-actions">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-button secondary"
                aria-label={`Bekijk GitHub voor ${title}`}
                onClick={() => handleProjectClick("github", githubUrl)}
              >
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </a>
            )}

            {docUrl && (
              <a
                href={docUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-button primary"
                aria-label={`Open ${docLabel || "documentatie"} voor ${title}`}
                onClick={() => handleProjectClick("document", docUrl)}
              >
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                <span>{docLabel || "Bekijk Document"}</span>
              </a>
            )}

            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-button primary"
                aria-label={`Bekijk project ${title}`}
                onClick={() => handleProjectClick("live_demo", link)}
              >
                <span>Live Demo</span>
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
