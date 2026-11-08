import React, { useContext } from "react";
import { ThemeContext } from "../App";
import SchoolProjects from "../component/SchoolProjects";
import "./css/Home.css";

const Projects = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      <main className="home-container">
        <SchoolProjects />
      </main>
    </div>
  );
};

export default Projects;
