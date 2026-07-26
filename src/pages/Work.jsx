import React from 'react';
import './Work.css';
import designareImg from '../assets/work_designare.png';
import cocoonImg from '../assets/work_cocoon.png';

const projectsList = [
  {
    number: '001',
    title: 'Design fusion 2026 -\nDesignare Conference.',
    category: 'Branding & Ui/Ux.',
    author: 'by Param Jain | Design Volt',
    image: designareImg,
    description: 'A bold, community-driven visual identity for "Designare Conference" including brand identity, website design, motion graphics, and a social media marketing campaign, built to reflect creativity, community, and growth.',
    link: '#',
    accentColor: '#e0533c', // Red title
    isLeft: true
  },
  {
    number: '002',
    title: 'Cocoon - Hostel\nManagement Application.',
    category: 'Branding & Ui/Ux.',
    author: 'by Param Jain | Design Volt',
    image: cocoonImg,
    description: 'Cocoon is a UI/UX case study focused on simplifying the hostel management process by transforming a rigid, manual system into a seamless digital experience. The project addresses common pain points faced by students, wardens, and parents. Cocoon creates a smoother approval process while maintaining trust and control for all stakeholders.',
    link: '#',
    highlighted: true, // Beige background title highlight
    isLeft: false
  }
];

function Work() {
  return (
    <main className="work-page">
      <header className="work-header">
        <a className="work-mark" href="#/" aria-label="Return home">
          RIYA CHHEDA
        </a>
        <p className="work-page-label">WORK / 02</p>
      </header>

      <section className="work-hero" aria-label="Work intro">
        <p className="work-kicker">curated index</p>
        <h1 className="work-hero-title">Selected Projects</h1>
        <p className="work-hero-subtitle">
          A showcase of detailed design systems, digital products, and brand stories.
        </p>
      </section>

      <section className="work-list" aria-label="Projects showcase">
        {projectsList.map((project) => (
          <div key={project.number} className={`work-item-row ${project.isLeft ? 'image-left' : 'image-right'}`}>
            
            {/* Image & Title Column */}
            <div className="work-visual-col">
              <div className="window-frame">
                <div className="window-bar">
                  <div className="window-dots">
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                  </div>
                  <span className="window-title">FEATURED</span>
                  <span className="window-number">[NO. {project.number}]</span>
                </div>
                <div className="window-body">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-display-img"
                  />
                  <div className="project-hover-overlay">
                    <span className="hover-btn">[ View. ]</span>
                  </div>
                </div>
              </div>

              <div className="project-meta">
                <span className="project-category">{project.category}</span>
                <span className="project-author">{project.author}</span>
              </div>

              <h2 
                className={`project-title ${project.highlighted ? 'has-highlight' : ''}`}
                style={project.accentColor ? { color: project.accentColor } : {}}
              >
                {project.title.split('\n').map((line, idx) => (
                  <React.Fragment key={idx}>
                    {line}
                    {idx < project.title.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h2>
            </div>

            {/* Description Column */}
            <div className="work-text-col">
              <p className="project-desc">{project.description}</p>
            </div>

          </div>
        ))}
      </section>

      <footer className="work-footer">
        <a href="#/">Back to Home</a>
        <span>Riya Chheda / Work</span>
      </footer>
    </main>
  );
}

export default Work;
