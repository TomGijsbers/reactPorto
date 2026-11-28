import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../App";
import { trackEvent } from "../utils/analytics";
import "./css/Home.css";
import "../tailwind.css";

const skillDomains = [
  {
    category: "Backend & Integratie",
    skills: ["C#", ".NET", "Ruby on Rails", "SQL", "Azure", "Boomi"],
  },
  {
    category: "Frontend",
    skills: ["React", "Blazor", "StimulusJS", "Tailwind", "Angular"],
  },
  {
    category: "Engineering & Roots",
    skills: ["Robotprogrammering (Cloos & Valk)", "TIG/MIG Lassen"],
  },
];

const Home = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      <main className="home-container">
        {/* Industrial Precision Bento Grid */}
        <div className="bento-grid">

          {/* 1. Main Hero Tile (Left, 7 columns) */}
          <section className="bento-card hero-card">
            <div className="bento-card-header">
              <span className="bento-section-label">01 // INTRO</span>
              <div className="status-badge">
                <span className="status-dot" aria-hidden="true"></span>
                Software Engineer @ Vencomatic Group
              </div>
            </div>

            <h1 className="bento-title">Tom Gijsbers</h1>
            <h2 className="bento-subtitle">Full-Stack Software Engineer</h2>

            <p className="bento-text">
              Gedreven door technologie, schaalbare architectuur en betrouwbare systemen. Mijn reis van de precisie in de metaalindustrie naar de logica van enterprise software weerspiegelt een hands-on, no-nonsense werkmentaliteit: complexe bedrijfsprocessen doorgronden en vertalen naar robuuste webapplicaties.
            </p>

            <div className="hero-cta-group">
              <Link
                to="/projects"
                className="bento-btn primary"
                onClick={() =>
                  trackEvent("cta_click", {
                    cta_label: "Bekijk Projecten",
                    destination: "/projects",
                    link_location: "home_hero",
                  })
                }
              >
                Bekijk Projecten
              </Link>
              <Link
                to="/stage"
                className="bento-btn secondary"
                onClick={() =>
                  trackEvent("cta_click", {
                    cta_label: "Bekijk Stage",
                    destination: "/stage",
                    link_location: "home_hero",
                  })
                }
              >
                Bekijk Stage
              </Link>
            </div>
          </section>

          {/* 2. Feature / Architecture Tile (Top-Right, 5 columns) */}
          <section className="bento-card action-card">
            <span className="bento-section-label">02 // ARCHITECTUUR & FOCUS</span>
            <h3>Van Proces naar Productiecode</h3>
            <p className="bento-text">
              Van complexe database-optimalisaties en systeemintegraties tot strakke, asynchrone frontend-interfaces: duik in de techniek, code en architecturale keuzes achter mijn werk.
            </p>

            <ul className="architecture-highlights">
              <li>
                <span className="highlight-metric">Backend & Cloud</span>
                <span className="highlight-detail">Service Objects, DTO-patronen & enterprise integraties</span>
              </li>
              <li>
                <span className="highlight-metric">Performance</span>
                <span className="highlight-detail">N+1 query-eliminatie, Eager Loading & asynchrone UI</span>
              </li>
            </ul>
          </section>

          {/* 3. Experience & Milestone Tile (Bottom-Left, 5 columns) */}
          <section className="bento-card bio-card">
            <span className="bento-section-label">03 // ERVARING</span>
            <h3>Van Stage naar Praktijk</h3>
            <p className="bento-text">
              Tijdens mijn afstudeerstage bij FourIQ heb ik een geavanceerde Management Rapportage Tool gerealiseerd met focus op data-integriteit en backend-optimalisatie. Inmiddels breng ik deze kennis dagelijks in de praktijk als Software Engineer bij Vencomatic Group, waar we intelligente oplossingen en integraties bouwen voor de wereldwijde agrarische sector.
            </p>
            <div className="milestone-tag">
              <span className="milestone-code">BSc</span>
              <span>Bachelor Toegepaste Informatica — Succesvol afgerond</span>
            </div>
          </section>

          {/* 4. Categorized Tech Stack Tile (Bottom-Right, 7 columns) */}
          <section className="bento-card skills-card">
            <span className="bento-section-label">04 // STACK</span>
            <h3>Expertise &amp; Technologie</h3>

            <div className="skills-domains">
              {skillDomains.map((domain) => (
                <div key={domain.category} className="skill-domain-group">
                  <h4 className="skill-domain-title">{domain.category}</h4>
                  <ul className="bento-skills-list">
                    {domain.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default Home;