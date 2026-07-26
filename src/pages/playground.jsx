import './Playground.css';

// Import all drawings from the drwaing folder
import drawing1 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.46.43 PM (1).jpeg';
import drawing2 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.46.43 PM.jpeg';
import drawing3 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.46.44 PM (1).jpeg';
import drawing4 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.46.44 PM.jpeg';
import drawing5 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.46.45 PM (1).jpeg';
import drawing6 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.46.45 PM.jpeg';
import drawing7 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.49.29 PM (1).jpeg';
import drawing8 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.49.29 PM.jpeg';
import drawing9 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.49.30 PM (1).jpeg';
import drawing10 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.49.30 PM (2).jpeg';
import drawing11 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.49.30 PM.jpeg';
import drawing12 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.49.55 PM.jpeg';
import drawing13 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.52.40 PM.jpeg';
import drawing14 from '../assets/drwaing/WhatsApp Image 2026-07-26 at 8.53.34 PM.jpeg';

const drawings = [
  drawing1, drawing2, drawing3, drawing4, drawing5, drawing6, drawing7,
  drawing8, drawing9, drawing10, drawing11, drawing12, drawing13, drawing14,
];

function Playground() {
  return (
    <main className="playground-page">
      <header className="playground-header">
        <a className="playground-mark" href="#/" aria-label="Return home">
          RIYA CHHEDA
        </a>
        <p className="playground-page-label">PLAYGROUND / 03</p>
      </header>

      <section className="playground-hero" aria-label="Playground intro">
        <p className="playground-kicker">warning: unsupervised creativity ahead</p>
        <h1 className="playground-title">
         Things That Make Me, Me
        </h1>
        <p className="playground-subtitle">
         
        
        </p>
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

      <footer className="playground-footer">
        <a href="#/">Back to Home</a>
        <span>Riya Chheda / Playground</span>
      </footer>
    </main>
  );
}

export default Playground;
