import React, { useState } from 'react';
import './Home.css';
import ThemeSwitcher from '../components/ThemeSwitcher.jsx';
import resumePdf from '../assets/MyCV.pdf';

const projects = [
  {
    id: 'studio-mega',
    lines: ['ABOUT', 'ME'],
    comment: ['Spoiler  ']
  },
  {
    id: 'the-brigade',
    lines: ['FEATURE', 'WORK'],
    comment: ['No', ' Bugs*  ']
  },
  {
    id: 'push',
    lines: ['EXPERIENCE'],
    comment: ['Character', 'Development  ']
  },
  {
    id: 'onyx-maps',
    lines: ['VIEW', 'RESUME'],
    comment: ['Hire ', 'Me?  ']
  },
  {
    id: 'icon-moto-sports',
    lines: ['CONTACT'],
    comment: ['Still', ' Here:)  ']
  },
];

function Home({ activeColor, onColorSelect }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="page-wrapper">
      {/* ══ Mobile-only Header (Logo + Hamburger) ══ */}
      <header className="mobile-header">
        <div className="mobile-logo">
          <h1>
            RIYA<br />
            CHHEDA<br />

          </h1>
        </div>
        <button
          className={`hamburger ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </header>

      {/* ══ Mobile-only Slide Drawer ══ */}
      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        <div className="drawer-content">
          <ThemeSwitcher activeColor={activeColor} onColorSelect={onColorSelect} />
          <div className="drawer-info">
            <p className="drawer-label">Software Developer</p>
            <p> Mumbai, India </p>
            <a href="mailto:whyriyachheda@gmail.com" className="bold-link">
              whyriyachheda@gmail.com
            </a>
          </div>
          <div className="drawer-links">
            <a href="#/about"><span>01</span> about</a>
            <a href="#/playground"><span>02</span> 404 error</a>
            {/* <a href="#/ai"><span>03</span> more cool stuff✨</a> */}
          </div>
          <div className="drawer-links">
            <a href="https://in.pinterest.com/ric0207050/_created/" target="_blank" rel="noreferrer"><span>03</span> pinterest</a>
            <a href="https://www.instagram.com/riyachheda02/" target="_blank" rel="noreferrer"><span>04</span> instagram</a>
            <a href="https://www.linkedin.com/in/riya-chheda-7b8263351/" target="_blank" rel="noreferrer"><span>05</span> linkedin</a>
          </div>
          <div className="drawer-links">
            <a href="https://github.com/riyachheda02" target="_blank" rel="noreferrer"><span>06</span> github</a>
          </div>
        </div>
      </div>

      {/* ══ SCROLLABLE: Project names ══ */}
      <main className="projects-container">
        {projects.map(({ id, lines, comment }) => (
          <div
            className="project-item"
            key={id}
            onClick={() => {
              if (id === 'studio-mega') {
                window.location.hash = '#/about';
              } else if (id === 'icon-moto-sports') {
                window.location.hash = '#/contact';
              } else if (id === 'the-brigade') {
                window.location.hash = '#/work';
              } else if (id === 'push') {
                window.location.hash = '#/experience';
              } else if (id === 'onyx-maps') {
                window.open(resumePdf, '_blank');
              } else {
                window.location.hash = '#/';
              }
            }}
          >
            <div className="year-slash">
              {comment.map((line, idx) => (
                <React.Fragment key={idx}>
                  {line}
                  {idx < comment.length - 1 && <br />}
                </React.Fragment>
              ))}
              <div className="slash"></div>
            </div>
            <h2 className="project-title">
              {lines.map((line, idx) => (
                <React.Fragment key={idx}>
                  {line}
                  {idx < lines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </h2>
          </div>
        ))}
      </main>

      {/* ══ FIXED: Logo & Footer Overlay (Desktop only) ══ */}
      <div className="bottom-overlay">
        <div className="logo-container">
          <h1 className="logo">
            RIYA<br />
            CHHEDA<br />

          </h1>
        </div>

        <footer className="footer-bar">
          <div className="footer-left">
            <div className="info-column">
              <p>Software Developer</p>
            </div>
            <div className="info-column">
              <p> Mumbai, India</p>
              <a href="mailto:whyriyachheda@gmail.com" className="bold-link">
                whyriyachheda@gmail.com
              </a>
            </div>
            <div className="info-column links">
              <a href="#/about">
                <span>01</span> About
              </a>
              <a href="#/playground">
                <span>02</span> 404 Error
              </a>
              {/* <a href="#/ai">
                <span>03</span> More Cool Stuff✨
              </a> */}
            </div>
          </div>

          <div className="footer-right">
            <div className="social-col">
              <a href="https://in.pinterest.com/ric0207050/_created/" target="_blank" rel="noreferrer">
                <span>03</span> pinterest
              </a>
              <a href="https://www.instagram.com/riyachheda02/" target="_blank" rel="noreferrer">
                <span>04</span> instagram
              </a>
              <a href="https://www.linkedin.com/in/riya-chheda-7b8263351/" target="_blank" rel="noreferrer">
                <span>05</span> linkedin
              </a>
            </div>
            <div className="social-col">
              <a href="https://github.com/riyachheda02" target="_blank" rel="noreferrer">
                <span>06</span> Github
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Home;
