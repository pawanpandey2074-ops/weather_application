
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';

function App() {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('weather-theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('weather-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === 'light' ? 'dark' : 'light'
    );
  }

  return (
    <div className={`app ${theme}-theme`}>

      <Navbar
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

      </Routes>

    </div>
  );
}

export default App;
