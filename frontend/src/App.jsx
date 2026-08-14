import React, { useState, useEffect } from 'react';
import './App.css';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Playground from './pages/Playground.jsx';
import Work from './pages/Work.jsx';
import Exp from './pages/Exp.jsx';
import AiPage from './pages/cool_stuff_ai.jsx';
import ThemeSwitcher from './components/ThemeSwitcher.jsx';

function App() {
  const [currentRoute, setCurrentRoute] = useState(window.location.hash || '#/');
  const [activeColor, setActiveColor] = useState(() => {
    return localStorage.getItem('portfolio-theme-color') || '#ffb300';
  });
  const [ripple, setRipple] = useState(null); // { x, y, color }

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Hash navigation otherwise preserves the old scroll position between pages.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [currentRoute]);

  // Update root CSS variable whenever activeColor changes
  useEffect(() => {
    document.documentElement.style.setProperty('--theme-color', activeColor);
  }, [activeColor]);

  const handleColorSelect = (newColor, event) => {
    if (newColor === activeColor) return;
    const x = event.clientX;
    const y = event.clientY;
    setRipple({ x, y, color: newColor });
  };

  return (
    <>
      {currentRoute === '#/about' ? (
        <About />
      ) : currentRoute === '#/contact' ? (
        <Contact />
      ) : currentRoute === '#/playground' ? (
        <Playground />
      ) : currentRoute === '#/work' ? (
        <Work />
      ) : currentRoute === '#/experience' ? (
        <Exp />
      ) : currentRoute === '#/ai' ? (
        <AiPage />
      ) : (
        <>
          <Home activeColor={activeColor} onColorSelect={handleColorSelect} />
          <ThemeSwitcher 
            activeColor={activeColor} 
            onColorSelect={handleColorSelect} 
          />
        </>
      )}

      {ripple && (
        <div 
          className="theme-ripple-wipe"
          style={{
            left: ripple.x,
            top: ripple.y,
            backgroundColor: ripple.color,
          }}
          onAnimationEnd={() => {
            setActiveColor(ripple.color);
            localStorage.setItem('portfolio-theme-color', ripple.color);
            setRipple(null);
          }}
        />
      )}
    </>
  );
}

export default App;
