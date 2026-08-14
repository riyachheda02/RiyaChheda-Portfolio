import './Exp.css';
import dbaLogo from '../assets/logos/dba_internship.png';
import sih2024Logo from '../assets/logos/sih2024.png';
import sih2025Logo from '../assets/logos/sih25.png';
import technoLogo from '../assets/logos/tpoly_techno.png';
import degreeLogo from '../assets/logos/degree_clg.png';

const stats = [
  ['3+', 'Years coding'],
  ['2', 'Hackathons participated'],
  ['1', 'Paper published'],
  ['4+', 'Projects built'],
];

const achievements = [
  {
    logo: sih2024Logo,
    date: '2024',
    title: 'Smart India Hackathon 2024',
    // description: 'Participated in Smart India Hackathon, collaborating to turn a problem statement into a working technology solution.',
  },
  {
    logo: sih2025Logo,
    date: '2025',
     title: 'Smart India Hackathon 2025',
    // description: 'Returned to Smart India Hackathon to build, learn, and solve real-world challenges with a team.',
  },
  {
    logo: technoLogo,
    date: '2024',
    title: 'Technofest — 2nd Runner-up',
    // description: 'Earned 2nd runner-up in the project exhibition at Thakur Polytechnic’s Technofest.',
  },
];

function Exp() {
  return (
    <main className="exp-page">
      <header className="exp-header">
        <a className="exp-mark" href="#/" aria-label="Return home">RIYA CHHEDA</a>
        <p className="exp-page-label">EXPERIENCE / 03</p>
      </header>

      <section className="exp-intro" aria-labelledby="experience-title">
        <p className="exp-kicker">The journey so far</p>
        <h1 id="experience-title">Learning by<br /><i>building.</i></h1>
        {/* <p className="exp-lead">A few milestones from my time in code, college, and collaborative problem-solving.</p> */}
      </section>

      <section className="exp-section" aria-labelledby="work-heading">
        <p className="exp-section-label">01 / Work experience</p>
        <h2 id="work-heading">Work experience</h2>
        <article className="exp-row exp-work-row">
          <img className="exp-logo" src={dbaLogo} alt="DBA Consultant internship logo" />
          <div className="exp-row-copy">
            <h3>DBA Consultant</h3>
            <p className="exp-role">Internship</p>
            <p>During my internship at DBA Consultants, I worked with the MERN stack and gained practical experience in frontend and full-stack development, MongoDB, and GitHub. I also explored AI/ML fundamentals, including basic model training, and learned how these technologies come together in real-world projects.</p>
          </div>
        </article>
      </section>

      <section className="exp-section" aria-labelledby="achievements-heading">
        <p className="exp-section-label">02 / Achievements / Participation</p>
        <h2 id="achievements-heading">Things I did along the way.<br /><i></i></h2>
        <div className="exp-timeline">
          {achievements.map((item) => (
            <article className="exp-row" key={item.title}>
              <img className="exp-logo" src={item.logo} alt="" />
              <div className="exp-row-copy">
                <p className="exp-date">{item.date}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="exp-section exp-education" aria-labelledby="education-heading">
        <p className="exp-section-label">03 / Education</p>
        <h2 id="education-heading">Education</h2>
        <article className="exp-row">
          <img className="exp-logo" src={degreeLogo} alt="Dwarkadas J. Sanghvi College of Engineering logo" />
          <div className="exp-row-copy">
            <p className="exp-date">2026 — 2029</p>
            <h3>Dwarkadas J. Sanghvi College of Engineering</h3>
            <p>Degree in Computer Engineering · Mumbai</p>
          </div>
        </article>
        <article className="exp-row exp-row-no-logo">
          <img className="exp-logo" src={technoLogo} alt="Thakur Polytechnic Technofest logo" />
          <div className="exp-row-copy">
            <p className="exp-date">2023 — 2026</p>
            <h3>Thakur Polytechnic</h3>
            <p>Diploma in Computer Engineering · Mumbai</p>
          </div>
        </article>
      </section>

      <section className="exp-stats" aria-label="Career highlights">
        {stats.map(([value, label]) => (
          <div className="exp-stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <p className="exp-closing-note">Not every experience was perfect, but each one left me better than I started.</p>

      <footer className="exp-footer">
        <a href="#/">Back to Home</a>
        <span>Riya Chheda / Experience</span>
      </footer>
    </main>
  );
}

export default Exp;
