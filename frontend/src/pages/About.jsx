import './About.css';
import selfPhoto from '../assets/selfPhoto.png';
import baggageImage from '../assets/baggage.jpeg';
import skillsImage from '../assets/skills.png';
import { useState } from 'react';

function About() {
	const [showMore, setShowMore] = useState(false);

	return (
		<main className="about-page">
			<header className="about-header">
				<a className="about-mark" href="#/" aria-label="Return home">
					RIYA CHHEDA
				</a>
				<p className="about-page-label">ABOUT / 01</p>
			</header>

			<section className="about-portrait-section">
				<figure className="about-portrait-frame">
					<img src={selfPhoto} alt="Riya Chheda" className="about-portrait" />
					<figcaption>Built different™</figcaption>
				</figure>
			</section>

			<section className="about-story" aria-label="About Riya">
				<div className="story-copy">
					<div className="story-body">
<p>
	Hii...<i>I'm Riya</i>, a Computer Engineering student passionate about building thoughtful software and turning ideas into real products. I enjoy backend development, application architecture, and designing systems that are functional, scalable, and user-focused. I'm always looking for opportunities to learn, experiment, and build something better than I did yesterday.
</p>
<p><i>
If you came here for the professional introduction... that's it.
If you're curious about the human behind the portfolio, here's the rest of the story. :)</i>
</p>
						<button
							className="read-more-button"
							type="button"
							onClick={() => setShowMore((isVisible) => !isVisible)}
							aria-expanded={showMore}
							aria-controls="about-story-details"
						>
							{showMore ? 'Read less' : 'Read more'}
						</button>
						<div
							id="about-story-details"
							className={`story-details ${showMore ? 'is-open' : ''}`}
							aria-hidden={!showMore}
						>
						

						<p>
							<b>A little about me.</b>
</p>
                            
<p>Somewhere along the way, I realized my favorite part of software wasn't the finished application it was the process of building it. Breaking an idea into features, connecting all the moving parts, designing the flow, and then slowly turning that mess of notes into a working application. Coding is just one part of that process the fun begins much earlier.</p>
<p>

Computer Engineering wasn't a childhood dream, though. If you had asked my younger self, I probably would've said I wanted to become an animator. I spent more time drawing, watching anime, reading manga and Webtoons, making random crafts, and creating things than doing... well, anything productive. (Sleeping also deserves an honorable mention.)</p>
<p>

Somewhere between making digital art on my laptop and being surrounded by engineers in my family, engineering started to feel like the right place for me—even if I didn't realize it at the time.
</p>
The funny part? I didn't choose Computer Engineering because I had a perfect plan. I chose it because I genuinely had no idea what else to choose. Turns out, sometimes the most unplanned decisions work out surprisingly well.
<p>
Over the last few years, I've discovered that I enjoy building products more than just writing code. I like thinking about architecture, backend development, feature planning, and solving problems that make an application feel complete. If I ever spend three hours staring at a whiteboard instead of writing code... I'm probably having fun.
</p>
<p>
One project that's especially close to me is FocusForge, my diploma major project. It started as an idea and slowly became something I was genuinely proud of. Building it taught me that creating software isn't just about getting things to work—it's about making decisions, changing them five minutes later, fixing bugs you somehow created yourself, and pretending everything was intentional.
</p>
<p>
College also gave me one of my favorite memories: winning Technofest. It reminded me that all the experimenting, debugging, and "why is this not working?" moments are usually worth it in the end.
</p>
<p>
Another thing I'm weirdly proud of is this portfolio. It was supposed to be finished months ago. Procrastination and I had a very committed relationship, but we finally broke up.
</p>
<p>
Outside of tech, you'll usually find me watching anime, reading books, manga or Webtoons, sketching, listening to music, journaling, taking photos, or watching podcasts. I also have a habit of overthinking everything and spending way too long perfecting tiny details that most people probably won't even notice. And yes... I occasionally stalk people's portfolios or LinkedIn profiles. Purely for research purposes, of course.
</p>
<p>
Right now, I'm still learning. The future honestly scares me a little, and strangely enough, that's what keeps me moving. I want to build better products, become a better engineer than I was yesterday, and keep exploring everything that catches my curiosity.
</p>
<p>
One day, I'd love to work at Google<i>(*Manifesting*)</i>. And if life decides to surprise me, maybe I'll also publish the novel—or Webtoon—that has been living in my notes for years.
</p>
<p>
Until then, you'll probably find me building something, learning something new... or wondering why my code worked yesterday but not today.

						</p>
						</div>
					</div>
				</div>
			</section>

<section className="about-quote" aria-label="Technical skills">
							<div className="quote-heading">
								<h2>I carry some baggage of </h2>
								<h2><i>
									        *technical skills*</i></h2>
							</div>
							<figure className="quote-image-frame">
								<img src={baggageImage} alt="A suitcase filled with technical skills" className="quote-image" />
							</figure>
						</section>

						<section className="journey-section" aria-labelledby="journey-heading">
							<p className="journey-label">The journey so far</p>
							{/* <h2 id="journey-heading">Learning, growing, becoming.</h2> */}
							<div className="journey-timeline">
								<article className="journey-step">
									<span className="journey-year">2011 - 2023</span>
									<div>
										<h3>Mahindra Academy</h3>
										{/* <p>School years where curiosity, creativity, and a love for making things first took shape.</p> */}
									</div>
								</article>
								<article className="journey-step">
									<span className="journey-year">2023 - 2026</span>
									<div>
										<h3>Thakur Polytechnic</h3>
										<p>Diploma in Computer Engineering</p>
									</div>
								</article>
							</div>
							<br></br>
							<figure className="skills-image-frame">
								<img src={skillsImage} alt="Creative skills and strengths brought to every project" className="skills-image" />
							</figure>
						</section>
			<p className="about-goodbye"><i>Now byee...</i></p>

			<footer className="about-footer">
				<a href="#/">Back to Home</a>
				<span>Riya Chheda / About</span>
			</footer>
		</main>
	);
}

export default About;
