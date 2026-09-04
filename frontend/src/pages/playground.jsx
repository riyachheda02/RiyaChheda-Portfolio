import React, { useState, useRef, useEffect, useCallback } from 'react';
import './Playground.css';
import favVideo from '../assets/FAVV.mp4';
import CdPlayer from '../components/CdPlayer.jsx';
import tobeContinued from '../assets/tobecontinued.png';

// Every supported image placed in this folder is included in the gallery automatically.
const drawingModules = import.meta.glob('../assets/drwaing/*.{jpeg,jpg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
});
const drawings = Object.entries(drawingModules)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([, source]) => source);

function Playground() {
  const [cursorPos, setCursorPos] = useState({ x: -200, y: -200 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const pageRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    page.addEventListener('mousemove', handleMouseMove);
    return () => {
      page.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleMouseMove]);

  return (
    <main className="playground-page" ref={pageRef}>
      <video
        src={favVideo}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={`favv-follower ${cursorVisible ? 'favv-visible' : ''}`}
        style={{
          left: cursorPos.x,
          top: cursorPos.y,
        }}
      />
      <header className="playground-header">
        <a className="playground-mark" href="#/" aria-label="Return home">
          RIYA CHHEDA
        </a>
        <p className="playground-page-label">404 ERROR PAGE / 02</p>
      </header>

      <section className="not-found-hero" aria-label="Playground intro">
        <div className="not-found-top">
          <h2>/Page Not Found</h2>
          <p>Looks like you've taken a wrong turn.</p>
        </div>

        <div className="not-found-middle">
          <h1>404.</h1>
        </div>

        <div className="not-found-bottom">
          <p
            className="blinking-text"
            onMouseEnter={() => setCursorVisible(true)}
            onMouseLeave={() => setCursorVisible(false)}
          >
            Maybe you were looking for: /// ↘
          </p>
        </div>
      </section>

      <section className="drawings-section" aria-label="Drawings gallery">
        <p className="drawings-label">✨Enjoyeee✨</p>
        <div className="drawings-grid" role="list">
          {drawings.map((src, i) => (
            <figure className="drawing-item" key={i} role="listitem">
              <img
                src={src}
                alt={`Drawing ${i + 1} by Riya Chheda`}
                className="drawing-img"
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </section>

      <p className="playground-goodbye"><i>yes, i did all of these...😌</i></p>


      {/* CD Jukebox Music Player */}
      <CdPlayer />

      <img src={tobeContinued} alt="To be continued..." className="tbc-image" />
      
      <footer className="playground-footer">
        <a href="#/">Back to Home</a>
        <span>Riya Chheda / 404 ERROR PAGE</span>
      </footer>
    </main>
  );
}

export default Playground;
