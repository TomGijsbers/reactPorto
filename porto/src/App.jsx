import { createContext, useEffect, useMemo, useState } from 'react';
import AppRoutes from "./Routes";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import NavBar from "./component/Nav";
import Footer from "./component/Footer";
import "./App.css";

export const ThemeContext = createContext({
  darkMode: false,
  toggleDarkMode: () => {},
});

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  useEffect(() => {
    const mode = darkMode ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', mode);
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
        },
      }),
    [darkMode]
  );

  useEffect(() => {
    // Add Google Analytics
    // Create script for gtag.js
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-JL7N7BJT5T';
    document.head.appendChild(gtagScript);

    // Create script for gtag configuration
    const dataLayerScript = document.createElement('script');
    dataLayerScript.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-JL7N7BJT5T');
    `;
    document.head.appendChild(dataLayerScript);

    // Cleanup function to remove scripts when component unmounts
    return () => {
      document.head.removeChild(gtagScript);
      document.head.removeChild(dataLayerScript);
    };
  }, []); // Empty dependency array means this runs once on mount

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      <ThemeProvider theme={theme}>
        <NavBar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <div className="app-content">
          <AppRoutes />
        </div>
        <Footer />
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export default App;