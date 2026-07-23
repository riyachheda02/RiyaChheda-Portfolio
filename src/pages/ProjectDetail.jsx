import React from 'react';
import './ProjectDetail.css';

const projectData = {
  'studio-mega': {
    title: 'STUDIO MEGA',
    desc: 'Collaborating with Studio Mega to build custom interactive Web experiences. Pushing the boundaries of web development and typography.',
    year: '2018',
    role: 'Front-end Developer',
    services: 'React, Animation, CSS Skew',
  },
  'the-brigade': {
    title: 'THE BRIGADE',
    desc: 'An agency partnership delivering high-performance campaigns and web applications for global brands.',
    year: '2018',
    role: 'Technical Lead',
    services: 'Next.js, Tailwind, Performance',
  },
  'push': {
    title: 'PUSH',
    desc: 'A minimalist landing page with strong layout and smooth scroll interactions, developed for a creative studio.',
    year: '2017',
    role: 'Creative Developer',
    services: 'Vite, Vanilla CSS, WebGL',
  },
  'onyx-maps': {
    title: 'ONYX MAPS',
    desc: 'Detailed interactive map interfaces and mapping tool designs, built for mapping outdoors.',
    year: '2017',
    role: 'Front-end Developer',
    services: 'Mapbox, React, Canvas',
  },
  'icon-moto-sports': {
    title: 'ICON MOTO-SPORTS',
    desc: 'High-octane web design and interactive asset loading for a premium motorsports lifestyle brand.',
    year: '2016',
    role: 'Front-end Engineer',
    services: 'Three.js, Asset Optimization',
  },
  'parliament': {
    title: 'PARLIAMENT',
    desc: 'Custom CMS implementation and corporate site structure for a design and marketing agency.',
    year: '2015',
    role: 'Lead Developer',
    services: 'Craft CMS, Twig, Sass',
  },
  'hayden-shapes': {
    title: 'HAYDEN-SHAPES',
    desc: 'E-commerce and surfboard builder integration, designed with custom options and real-time previews.',
    year: '2015',
    role: 'Developer',
    services: 'Shopify, React, WebGL',
  },
  'zervice': {
    title: 'ZERVICE',
    desc: 'Clean dashboard architecture and UI components for service providers and analytics tracking.',
    year: '2013',
    role: 'Full Stack Developer',
    services: 'Node.js, React, D3.js',
  },
};

function ProjectDetail({ projectId }) {
  const project = projectData[projectId] || {
    title: 'PROJECT NOT FOUND',
    desc: 'The project you are looking for does not exist.',
    year: 'N/A',
    role: 'N/A',
    services: 'N/A',
  };

  return (
    <main className="detail-container">
      <header className="detail-header">
        <a href="#/" className="back-link">
          ← BACK TO HOME
        </a>
      </header>

      <div className="detail-content">
        <h1 className="detail-title">{project.title}</h1>

        <div className="detail-grid">
          <div className="detail-meta">
            <div className="meta-item">
              <span className="meta-label">YEAR</span>
              <span className="meta-value">{project.year}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">ROLE</span>
              <span className="meta-value">{project.role}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">SERVICES</span>
              <span className="meta-value">{project.services}</span>
            </div>
          </div>

          <div className="detail-desc">
            <p>{project.desc}</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProjectDetail;
