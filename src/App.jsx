import React, { useState, useEffect } from 'react';
import './App.css';
import Home from './pages/Home.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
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

  const getRouteComponent = () => {
    if (currentRoute.startsWith('#/work/')) {
      const projectId = currentRoute.replace('#/work/', '');
      return <ProjectDetail projectId={projectId} />;
    }
    return <Home />;
  };

  return (
    <>
      {currentRoute.startsWith('#/work/') ? (
        <>
          {getRouteComponent()}
          <ThemeSwitcher 
            activeColor={activeColor} 
            onColorSelect={handleColorSelect} 
          />
        </>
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
