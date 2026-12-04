import Script from "next/script";
import Shelf from "./shelf";

const galleryImageSizes =
  "(max-width: 650px) calc((100vw - 3.45rem) / 2), (max-width: 864px) calc((100vw - 8rem) / 4), 11.5rem";
const emailAddress = "denystsinyk@gmail.com";

export default function Home() {
  return (
    <>
      <canvas id="snow" aria-hidden="true"></canvas>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="page" id="top">
        <header className="site-header">
          <nav aria-label="Main navigation">
            <a href="#about">about</a>
            <a href="#work">work</a>
            <a href="#projects">projects</a>
            <a
              href="./DenysTsinyk_Resume.pdf"
              download="DenysTsinyk_Resume.pdf"
              aria-label="Download resume (PDF)"
            >
              resume <span aria-hidden="true">↓</span>
            </a>
            <span>
              <button type="button" data-copy-email={emailAddress} aria-label="Copy email address">
                email
              </button>
              <span className="copy-email-status" role="status" />
            </span>
          </nav>
          <button className="header-theme" data-theme-toggle aria-label="Toggle color theme">
            day / night
          </button>
        </header>
        <main id="main">
          <div className="hero">
            <div className="hero-flex">
              <div className="hero-text">
                <h1>Denys Tsinyk</h1>
                <div className="hero-status">
                  <p className="now">
                    Trust and Safety @ <b>Character.AI</b> &middot; CS @ Pitt
                  </p>
                  <p className="now">
                    prev @ <b>NFL</b>, <b>MedPath</b>, <b>Pitt TA</b>, <b>SteelHacks</b>
                  </p>
                </div>
                <div className="hero-links">
                  <a
                    className="hero-link"
                    href="https://github.com/denystsinyk"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github <span aria-hidden="true">&#8599;</span>
                  </a>
                  <span className="hero-sep" aria-hidden="true">
                    &middot;
                  </span>
                  <a
                    className="hero-link"
                    href="https://www.linkedin.com/in/denystsinyk"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin <span aria-hidden="true">&#8599;</span>
                  </a>
                  <span className="hero-sep" aria-hidden="true">
                    &middot;
                  </span>
                  <span className="hero-meta">graduating dec ’27</span>
                </div>
              </div>
              <figure className="me">
                <img
                  src="./assets/denystsinyk-portrait.webp"
                  srcSet="./assets/denystsinyk-portrait-576.webp 576w, ./assets/denystsinyk-portrait.webp 864w"
                  sizes="(max-width: 331px) calc(100vw - 2.7rem), 14.5rem"
                  fetchPriority="high"
                  alt="Denys at SteelHacks"
                  width="864"
                  height="1080"
                />
              </figure>
            </div>
          </div>

          <Shelf />

          <section id="about">
            <h2>About</h2>

            <p>
              I am a CS major at the University of Pittsburgh. I TA and peer tutor for Data Structures
              &amp; Algorithms, and I am a 2x Executive Director of{" "}
              <a href="https://steelhacks.org/" target="_blank" rel="noopener noreferrer">
                SteelHacks
              </a>
              . I am also a former officer of{" "}
              <a href="https://pittcsc.org/" target="_blank" rel="noopener noreferrer">
                PittCSC
              </a>
              .
            </p>

            <p>
              I grew up loving tech, started coding in high school, and eventually followed
              that interest into computer science in college. Since then, I have especially enjoyed
              working in security and safety, including work at the{" "}
              <a href="https://www.nfl.com/" target="_blank" rel="noopener noreferrer">
                NFL
              </a>{" "}
              and{" "}
              <a href="https://character.ai/" target="_blank" rel="noopener noreferrer">
                Character.AI
              </a>
              .
            </p>
            <div className="offclock-heading">
              <h3>In my free time</h3>
            </div>
            <div className="life-gallery">
              <figure className="life-photo">
                <div className="life-photo-frame life-photo-snowboard">
                  <img
                    src="./assets/snowboarding-800.webp"
                    srcSet="./assets/snowboarding-400.webp 400w, ./assets/snowboarding-800.webp 800w"
                    sizes={galleryImageSizes}
                    alt="Snowboarding on a sunny winter day"
                    width="800"
                    height="600"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
              <figure className="life-photo life-photo-hike">
                <div className="life-photo-frame">
                  <img
                    src="./assets/hiking-800.webp"
                    srcSet="./assets/hiking-400.webp 400w, ./assets/hiking-800.webp 800w"
                    sizes={galleryImageSizes}
                    alt="Hiking a forest trail with mountains in the distance"
                    width="800"
                    height="1067"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
              <figure className="life-photo life-photo-mountain">
                <div className="life-photo-frame">
                  <img
                    src="./assets/mountain-800.webp"
                    srcSet="./assets/mountain-400.webp 400w, ./assets/mountain-800.webp 800w"
                    sizes={galleryImageSizes}
                    alt="A mountain view during a hike"
                    width="800"
                    height="600"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
              <figure className="life-photo">
                <div className="life-photo-frame">
                  <img
                    src="./assets/soccer-800.webp"
                    srcSet="./assets/soccer-400.webp 400w, ./assets/soccer-800.webp 800w"
                    sizes={galleryImageSizes}
                    alt="My soccer team celebrating with a cup"
                    width="800"
                    height="600"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
            </div>
          </section>

          <section id="work">
            <h2>Work</h2>

            <article className="job">
              <div className="job-head">
                <h3>Character.AI</h3>
                <span className="dates">Summer 2026 - present</span>
              </div>
              <p className="role">Software Engineer Intern | Trust &amp; Safety</p>
              <p>Product and Operational Safety</p>
            </article>

            <article className="job">
              <div className="job-head">
                <h3>National Football League</h3>
                <span className="dates">Summer 2025</span>
              </div>
              <p className="role">Software Engineer Intern | InfoSec</p>
              <p>Security Operations</p>
            </article>

            <article className="job">
              <div className="job-head">
                <h3>MedPath</h3>
                <span className="dates">Spring 2025</span>
              </div>
              <p className="role">Software Engineer Intern</p>
              <p>Medical Education Platform</p>
            </article>

            <article className="job">
              <div className="job-head">
                <h3>University of Pittsburgh</h3>
                <span className="dates">Fall 2025 - present</span>
              </div>
              <p className="role">Teaching Assistant</p>
              <p>Data Structures and Algorithms</p>
            </article>
          </section>

          <section id="projects">
            <h2>Projects</h2>
            <a className="project-card" href="https://github.com/denystsinyk/worthit">
              <span className="project-number">01 /</span>
              <div>
                <h3>
                  worthit <span aria-hidden="true">↗</span>
                </h3>
                <p>Never miss an AMEX benefit again</p>
              </div>
            </a>
            <a className="project-card" href="https://github.com/denystsinyk/Pitt2PIT">
              <span className="project-number">02 /</span>
              <div>
                <h3>
                  Pitt2PIT <span aria-hidden="true">↗</span>
                </h3>
                <p>Cheap rides for Pitt Students</p>
              </div>
            </a>
            <p className="more-projects">
              <a href="https://github.com/denystsinyk">
                See all projects on GitHub <span aria-hidden="true">↗</span>
              </a>
            </p>
          </section>

          <section id="contact">
            <h2>Info</h2>
            <ul className="contact-list">
              <li>
                <span className="label">email</span>
                <span>
                  <button
                    type="button"
                    data-copy-email={emailAddress}
                    aria-label={`Copy ${emailAddress}`}
                  >
                    {emailAddress}
                  </button>
                  <span className="copy-email-status" role="status" />
                </span>
              </li>
              <li>
                <span className="label">github</span>
                <a href="https://github.com/denystsinyk">github.com/denystsinyk</a>
              </li>
              <li>
                <span className="label">linkedin</span>
                <a href="https://www.linkedin.com/in/denystsinyk">linkedin.com/in/denystsinyk</a>
              </li>
            </ul>
          </section>
        </main>
        <footer>
          <div className="foot-row">
            <span>&copy; {new Date().getFullYear()} Denys Tsinyk</span>
            <div className="footer-controls">
              <button id="weather-toggle" aria-pressed="false">
                pause weather
              </button>
              <button id="theme-toggle" aria-label="Toggle color theme">
                <span className="to-dark">night&nbsp;&darr;</span>
                <span className="to-light">day&nbsp;&uarr;</span>
              </button>
            </div>
          </div>
        </footer>
      </div>

      <Script src="./site.js" strategy="afterInteractive" />
    </>
  );
}
