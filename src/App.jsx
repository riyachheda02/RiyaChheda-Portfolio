import React, { useState, useEffect } from 'react';
import './App.css';
import Home from './pages/Home.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';

function App() {
  const [currentRoute, setCurrentRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const getRouteComponent = () => {
    if (currentRoute.startsWith('#/work/')) {
      const projectId = currentRoute.replace('#/work/', '');
      return <ProjectDetail projectId={projectId} />;
    }
    return <Home />;
  };

  return getRouteComponent();
}

export default App;
