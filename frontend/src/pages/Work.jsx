import { useState } from 'react';
import './Work.css';
import portfolioImage from '../assets/works/portfolio.png';
import medicalRagImage from '../assets/works/MedicalChatbotRAG.png';
import focusForgeImage from '../assets/works/focusForge.png';
import moodTrackerImage from '../assets/works/MoodTraker.png';

const projects = [
  {
    year: '2026',
    name: 'Resume Checker',
    status: 'Work in progress',
    description: 'A practical resume review tool that helps turn a first draft into a stronger application-ready document.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
    previewClass: 'resume-preview',
    repoUrl: '', // Paste the Resume Checker repository URL here.
  },
  {
    year: '2026',
    name: 'Medical Chatbot',
    status: 'Built',
    description: 'A retrieval-augmented chatbot designed to surface relevant medical information from a knowledge base.',
    technologies: ['Python', 'RAG', 'LangChain', 'Vector Database'],
    image: medicalRagImage,
    repoUrl: 'https://github.com/riyachheda02/medical-rag-chatbot',
  },
  {
    year: '2026',
    name: 'Portfolio Website',
    status: 'Live',
    description: 'This little corner of the internet — an experimental portfolio made to feel more like a place than a page.',
    technologies: ['React', 'Vite', 'CSS', 'GSAP'],
    image: portfolioImage,
    repoUrl: '', // Paste the Portfolio Website repository URL here.
  },
  {
    year: '2026',
    name: 'FocusForge',
    status: 'Work in progress',
    description: 'My diploma major project: a focused productivity space for planning, tracking, and doing meaningful work.',
    technologies: ['React', 'Node.js', 'Express', 'Firebase'],
    image: focusForgeImage,
    repoUrl: '', // Paste the FocusForge repository URL here.
  },
  {
    year: '2026',
    name: 'Mood Tracker',
    status: 'Built',
    description: 'A gentle daily mood-tracking mobile app for reflecting on feelings and noticing patterns over time.',
    technologies: ['React Native', 'Expo Go', 'JavaScript', 'AsyncStorage'],
    image: moodTrackerImage,
    repoUrl: 'https://github.com/riyachheda02/Mood_Tracker_App', // Paste the Mood Tracker repository URL here.
  },
];

function ResumePreview() {
  return (
    <div className="resume-preview-art" aria-hidden="true">
      <div className="resume-preview-top"><span>Resume review</span><b>92</b></div>
      <div className="resume-preview-line long" />
      <div className="resume-preview-line" />
      <div className="resume-preview-line short" />
      <div className="resume-preview-score"><span>ATS score</span><strong>Great match</strong></div>
      <div className="resume-preview-bars"><i /><i /><i /><i /></div>
    </div>
  );
}

function Work() {
  const [activeProject, setActiveProject] = useState(null);
  const [cursor, setCursor] = useState({ x: -500, y: -500 });
  const project = activeProject === null ? null : projects[activeProject];

  const movePreview = (event) => setCursor({ x: event.clientX, y: event.clientY });

  return (
    <main className="work-page" onMouseMove={movePreview}>
      <header className="work-header">
        <a className="work-mark" href="#/" aria-label="Return home">RIYA CHHEDA</a>
        <p className="work-page-label">WORK / 02</p>
      </header>

      <section className="work-intro" aria-labelledby="work-heading">
        <p className="work-kicker">A selection of work from my journey so far.</p>
        <h1 id="work-heading">SELECTED <i>WORKS</i></h1>
        <p className="work-hint">Hover a project to peek at it.</p>
      </section>

      <section className="work-list" aria-label="Projects">
        {projects.map((item, index) => (
          <article
            className={`work-project ${activeProject === index ? 'is-active' : ''}`}
            key={item.name}
            onMouseEnter={() => setActiveProject(index)}
            onMouseLeave={() => setActiveProject(null)}
            onFocus={() => setActiveProject(index)}
            onBlur={() => setActiveProject(null)}
          >
            <div className="work-project-head">
              <span className="work-year">{item.year}</span>
              <h2>{item.name}</h2>
              <span className="work-status">{item.status}</span>
              {item.repoUrl ? (
                <a href={item.repoUrl} target="_blank" rel="noreferrer" className="github-link">Code ↗</a>
              ) : (
                <span className="github-link is-disabled">Code link soon</span>
              )}
            </div>
            <div className="work-project-details">
              <p>{item.description}</p>
              <div className="work-tags" aria-label={`Technologies used for ${item.name}`}>
                {item.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
              <div className="work-mobile-preview">
                {item.image ? <img src={item.image} alt={`${item.name} preview`} /> : <ResumePreview />}
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className={`work-preview-follower ${project ? 'is-visible' : ''}`} style={{ left: cursor.x, top: cursor.y }} aria-hidden="true">
        {project?.image ? <img src={project.image} alt="" /> : <ResumePreview />}
      </div>

      <p className="work-closing-note">Still figuring things out, still building things, still adding to the list.</p>

      <footer className="work-footer">
        <a href="#/">Back to Home</a>
        <span>Riya Chheda / Work</span>
      </footer>
    </main>
  );
}

export default Work;
