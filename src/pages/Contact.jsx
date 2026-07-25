import React, { useState } from 'react';
import './Contact.css';
import emailcard from '../assets/emailcard.png';
import githubcard from '../assets/githubcard.jpeg';
import instacard from '../assets/instacard.jpeg';
import linkedincard from '../assets/linkedincard.jpeg';
import pinterestcard from '../assets/pinterstcard.jpeg';
import twittercard from '../assets/twittercard.jpeg';

const connectCards = [
  {
    name: 'GitHub',
    tag: 'Code',
    label: 'Open GitHub',
    href: 'https://github.com/',
    image: githubcard,
    bgColor: '#24292e',
    message: 'Hurray! You found my GitHub',
  },
  {
    name: 'LinkedIn',
    tag: 'Network',
    label: 'Open LinkedIn',
    href: 'https://www.linkedin.com/',
    image: linkedincard,
    bgColor: '#0a66c2',
    message: 'Hurray! You found my LinkedIn',
  },
  {
    name: 'Instagram',
    tag: 'Visuals',
    label: 'Open Instagram',
    href: 'https://www.instagram.com/',
    image: instacard,
    bgColor: '#e4405f',
    message: 'Hurray! You found my Instagram',
  },
  {
    name: 'Pinterest',
    tag: 'Ideas',
    label: 'Open Pinterest',
    href: 'https://www.pinterest.com/',
    image: pinterestcard,
    bgColor: '#e60023',
    message: 'Hurray! You found my Pinterest',
  },
  {
    name: 'Twitter',
    tag: 'Updates',
    label: 'Open Twitter',
    href: 'https://x.com/',
    image: twittercard,
    bgColor: '#000000',
    message: 'Hurray! You found my Twitter',
  },
  {
    name: 'Email',
    tag: 'Hello',
    label: 'Send an email',
    href: 'mailto:whyriyachheda@gmail.com',
    image: emailcard,
    bgColor: '#ff6b6b',
    message: 'Hurray! You found my Email',
  },
];

function Contact() {
  const [flippedCards, setFlippedCards] = useState({});

  const handleCardClick = (e, cardName) => {
    if (window.innerWidth <= 640) {
      e.preventDefault();
      setFlippedCards(prev => ({
        ...prev,
        [cardName]: !prev[cardName]
      }));
    }
  };

  const handleCardLinkClick = (e, cardName) => {
    if (window.innerWidth <= 640 && !flippedCards[cardName]) {
      e.preventDefault();
    }
  };

  return (
    <main className="contact-page">
      <header className="contact-header">
        <a className="contact-mark" href="#/" aria-label="Return home">
          RIYA CHHEDA
        </a>
        <p className="contact-page-label">CONTACT / 05</p>
      </header>

      <section className="contact-center">
        <div className="contact-card-shell">
          <div className="contact-intro">
            <h1>Let's connect</h1>
            <p className="contact-caption contact-caption-desktop">hover on card to reveal info</p>
          </div>

          <div className="contact-grid" role="list" aria-label="Contact cards">
            {connectCards.map((card) => (
              <div
                className={`contact-card ${flippedCards[card.name] ? 'is-flipped' : ''}`}
                key={card.name}
                role="listitem"
                onClick={(e) => handleCardClick(e, card.name)}
              >
                <a
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  className="card-link"
                  onClick={(e) => handleCardLinkClick(e, card.name)}
                >
                  <div className="card-inner">
                    <div
                      className="card-face card-front"
                      style={{ backgroundImage: `url(${card.image})` }}
                    />
                    <div
                      className="card-face card-back"
                      style={{ backgroundColor: card.bgColor }}
                    >
                      <p className="card-message">{card.message}</p>
                      <span className="card-link-text">Click here →</span>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          <p className="contact-message">
            Thank you for visiting! Would love to collaborate on projects, ideas, or anything design.
          </p>
        </div>
      </section>

      <footer className="contact-footer">
        <a href="#/">Back to Home</a>
        <span>Riya Chheda / Contact</span>
      </footer>
    </main>
  );
}

export default Contact;
