import React, { useContext } from 'react';
import { ThemeContext } from '../App';
import "../views/css/ThemeToggle.css";

const ThemeToggle = () => {
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);

  return (
    <div className="theme-toggle">
      <label className="switch">
        <input
          type="checkbox"
          checked={darkMode}
          onChange={toggleDarkMode}
          aria-label="Schakel tussen licht en donker thema"
        />
        <span className="slider"></span>
      </label>
      <span className="theme-label">{darkMode ? 'Dark Mode' : 'Light Mode'}</span>
    </div>
  );
};

export default ThemeToggle;

