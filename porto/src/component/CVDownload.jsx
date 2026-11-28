import React from "react";
import { trackEvent } from "../utils/analytics";
import "./CVDownload.css";

const cvPDF = "/documents/CV-TomGijsbers-1.pdf";

const CVDownload = ({ darkMode }) => {
  return (
    <div className={`cv-section ${darkMode ? "cv-section-dark" : ""}`}>
      <h2 className="cv-title">Laten we samenwerken</h2>
      <p className="cv-description">
        Bekijk mijn CV voor een volledig overzicht van mijn vaardigheden, ervaring en opleiding, of neem direct contact op.
      </p>

      <div className="cv-buttons">
        <a
          href={cvPDF}
          target="_blank"
          rel="noopener noreferrer"
          className="cv-button"
          onClick={() =>
            trackEvent("view_cv", {
              file_name: "CV-TomGijsbers-1.pdf",
              link_location: "about_page",
            })
          }
        >
          CV Bekijken
        </a>

        <a
          href="mailto:tom.gijsbers@outlook.com"
          className="cv-button"
          onClick={() =>
            trackEvent("contact_click", {
              method: "email",
              link_location: "about_page",
            })
          }
        >
          Contact Opnemen
        </a>
      </div>
    </div>
  );
};

export default CVDownload;