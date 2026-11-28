import { createContext, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import AppRoutes from "./Routes";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import NavBar from "./component/Nav";
import Footer from "./component/Footer";
import { trackPageView } from "./utils/analytics";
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

  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname, location.search);
  }, [location.pathname, location.search]);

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