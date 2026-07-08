import './App.css';

const App = () => {
  const socialLinks = {
    github: "https://github.com/Paranoi4?tab=repositories",
    linkedin: "https://www.linkedin.com/in/joseph-angelo-narciso-928ab3325/",
    instagram: "https://www.instagram.com/joshnarciso_/",
  };

  return (
    <div className="portfolio-page">
      <div className="live-bg" aria-hidden="true">
        <span className="blob blob-1"></span>
        <span className="blob blob-2"></span>
        <span className="blob blob-3"></span>
        <span className="grain"></span>
      </div>

      <header className="top-nav">
        <div className="nav-inner">
          <a className="brand-mark" href="#home" aria-label="Go to home">
            <span>I</span>
          </a>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Featured Projects</a>
          </nav>
        </div>
      </header>

      <main id="home" className="hero-layout">
        <section className="intro-row">
          <div className="intro-copy">
            <p className="intro-greeting">
              Hello! I&apos;m <span>Joseph Angelo Narciso</span>
            </p>
           

            <h1>Full-Stack Developer<span className="cursor">|</span></h1>
            <p className="intro-footnote">
              Building modern, user-focused web apps 
              
            </p>
            
          

            <div className="hero-actions">
              <a className="works-button" href="#skills">
                View My Works
                <span className="works-button-arrow" aria-hidden="true">&rarr;</span>
              </a>

              <a className="scroll-indicator" href="#about" aria-label="Keep scrolling to about section">
                <span className="scroll-indicator-icon" aria-hidden="true">&darr;</span>
                <span className="scroll-indicator-text">Keep Scrolling</span>
              </a>
            </div>
          </div>

          <div className="avatar-panel">
            <div className="avatar-glow"></div>
            <div className="avatar-core">
              <img
                className="avatar-photo"
                src="/BS%20IT%20-%20Narciso.jpg"
                alt="Joseph Angelo Narciso"
              />
            </div>
          </div>
        </section>

        <section id="about" className="about-row">
          <div className="about-avatar" aria-label="Social links">
            <div className="programmer-avatar-icon programmer-avatar-small" aria-hidden="true">
              <span className="programmer-terminal">
                <span className="programmer-terminal-bar"></span>
                <span className="programmer-terminal-code">&lt;/&gt;</span>
              </span>
              <span className="programmer-chip">DEV</span>
            </div>

            <div className="about-social-row">
              <a className="about-social-link" href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.66-.22.66-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.9-.63.07-.62.07-.62 1 .07 1.52 1.06 1.52 1.06.89 1.56 2.33 1.11 2.9.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.1 0-1.13.39-2.05 1.03-2.77-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.06A9.34 9.34 0 0 1 12 6.9c.85 0 1.71.12 2.51.35 1.91-1.34 2.75-1.06 2.75-1.06.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.77 0 3.97-2.34 4.83-4.57 5.09.36.32.68.93.68 1.87 0 1.35-.01 2.43-.01 2.76 0 .27.17.59.67.49A10.3 10.3 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                </svg>
              </a>

              <a className="about-social-link" href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.94 8.5A1.94 1.94 0 1 1 6.94 4.6a1.94 1.94 0 0 1 0 3.9ZM5.2 10h3.47v9.4H5.2V10Zm5.52 0h3.33v1.28h.05c.46-.88 1.6-1.8 3.3-1.8 3.52 0 4.17 2.35 4.17 5.4v4.52h-3.47v-4c0-.96-.02-2.2-1.33-2.2-1.33 0-1.54 1.06-1.54 2.13v4.07h-3.47V10Z" />
                </svg>
              </a>

              <a className="about-social-link" href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram profile">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM18.2 6.8a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z" />
                  <path d="M12 3.8c2.67 0 2.99.01 4.04.06 1 .05 1.55.21 1.91.35.48.19.83.42 1.2.8.37.37.6.72.79 1.2.15.36.31.9.35 1.9.05 1.06.07 1.38.07 4.05 0 2.67-.02 2.99-.07 4.04-.04 1-.2 1.55-.35 1.91a3.2 3.2 0 0 1-.79 1.2c-.37.37-.72.6-1.2.79-.36.15-.9.31-1.91.35-1.05.05-1.37.07-4.04.07-2.67 0-2.99-.02-4.05-.07-1-.04-1.54-.2-1.9-.35a3.2 3.2 0 0 1-1.2-.79 3.2 3.2 0 0 1-.8-1.2c-.14-.36-.3-.9-.35-1.91-.05-1.05-.06-1.37-.06-4.04 0-2.67.01-2.99.06-4.05.05-1 .21-1.54.35-1.9.2-.48.42-.83.8-1.2.37-.38.72-.6 1.2-.8.36-.14.9-.3 1.9-.35 1.06-.05 1.38-.06 4.05-.06Zm0-1.8c-2.72 0-3.06.01-4.13.07-1.06.05-1.79.22-2.42.46-.65.25-1.2.59-1.75 1.14-.55.55-.9 1.1-1.15 1.75-.24.63-.4 1.36-.45 2.42C2.01 8.94 2 9.28 2 12s.01 3.06.07 4.13c.05 1.06.21 1.79.45 2.42.25.65.6 1.2 1.15 1.75s1.1.9 1.75 1.15c.63.24 1.36.4 2.42.45 1.07.06 1.41.07 4.13.07s3.06-.01 4.13-.07c1.06-.05 1.79-.21 2.42-.45.65-.25 1.2-.6 1.75-1.15s.9-1.1 1.15-1.75c.24-.63.4-1.36.45-2.42.06-1.07.07-1.41.07-4.13s-.01-3.06-.07-4.13c-.05-1.06-.21-1.79-.45-2.42a5 5 0 0 0-1.15-1.75c-.55-.55-1.1-.9-1.75-1.14-.63-.24-1.36-.4-2.42-.46C15.06 2.01 14.72 2 12 2Z" />
                </svg>
              </a>
            </div>
          </div>

          <h2>
            ABOUT ME <span className="about-code-badge" aria-hidden="true">&lt;/&gt;</span>
          </h2>

          <p className="current-role">
            BS Information Technology graduate, <a href="#skills">Ateneo de Davao University.</a>
          </p>

          <p className="about-copy">
            Hi, I'm Joseph Angelo Narciso, an IT graduate and aspiring full-stack developer with a passion for 
            building practical and user-friendly applications. I enjoy developing web using 
            technologies such as JavaScript, React, Django and more. 
            Throughout my academic projects, I've gained experience in designing responsive interfaces, managing
             databases, and creating systems that solve real-world problems.  
          </p>

          <div className="about-highlights" aria-label="About me highlights">
            <div className="about-highlight-card">
              <span className="about-highlight-label">Education</span>
              <strong>BS Information Technology</strong>
            </div>

            <div className="about-highlight-card">
              <span className="about-highlight-label">Focus</span>
              <strong>Full-stack web development</strong>
            </div>

            <div className="about-highlight-card">
              <span className="about-highlight-label">Tools</span>
              <strong>React, Django, Flutter</strong>
            </div>
          </div>
        </section>

        <section id="skills" className="works-row">
          <h2>Skills & Technologies </h2>

          <div className="skills-grid" aria-label="Programming languages and technologies">
            <article className="skill-card skill-card-django">
              <p className="skill-name">Django</p>
              <div className="skill-icon" aria-hidden="true"><img src="/django.png" alt="Django" /></div>
              <span className="skill-accent"></span>
            </article>

            <article className="skill-card skill-card-js">
              <p className="skill-name">JavaScript</p>
              <div className="skill-icon" aria-hidden="true"><img src="/javascript_icon_130900.png" alt="JavaScript" /></div>
              <span className="skill-accent"></span>
            </article>

            <article className="skill-card skill-card-go">
              <p className="skill-name">Golanguage</p>
              <div className="skill-icon" aria-hidden="true"><img src="/golang_logo_icon_171073.png" alt="Golanguage" /></div>
              <span className="skill-accent"></span>
            </article>

            <article className="skill-card skill-card-mysql">
              <p className="skill-name">MySQL/SQLyog</p>
              <div className="skill-icon" aria-hidden="true"><img src="/mysql_original_wordmark_logo_icon_146417.png" alt="MySQL" /></div>
              <span className="skill-accent"></span>
            </article>

            <article className="skill-card skill-card-arduino">
              <p className="skill-name">Arduino</p>
              <div className="skill-icon" aria-hidden="true"><img src="/arduino_22429.png" alt="Arduino" /></div>
              <span className="skill-accent"></span>
            </article>

            <article className="skill-card skill-card-flutter">
              <p className="skill-name">Flutter</p>
              <div className="skill-icon" aria-hidden="true"><img src="/file_type_flutter_icon_130599.png" alt="Flutter" /></div>
              <span className="skill-accent"></span>
            </article>

            <article className="skill-card skill-card-figma">
              <p className="skill-name">Figma</p>
              <div className="skill-icon" aria-hidden="true"><img src="/figma.png" alt="Figma" /></div>
              <span className="skill-accent"></span>
            </article>

            <article className="skill-card skill-card-github">
              <p className="skill-name">GitHub</p>
              <div className="skill-icon" aria-hidden="true"><img src="/github.png" alt="GitHub" /></div>
              <span className="skill-accent"></span>
            </article>
          </div>
        </section>

        <section id="projects" className="projects-section">
          <h2 className="projects-heading">Works</h2>

          {/* Project 1 — text left, preview right */}
          <article className="project-row project-row-text-first">
            <div className="project-info">
              <p className="project-label">#1</p>
              <h3 className="project-title">Bevanda POS system</h3>
              <div className="project-desc">
                <p>
                  A full-stack point-of-sale system built with Django and MySQL. Supports product management,
                  sales tracking, customer management, and reporting.
                </p>
              </div>
              <ul className="project-tech-list" aria-label="Technologies used">
                <li>Django</li>
                <li>MySQL</li>
                <li>JavaScript</li>
                <li>Tailwind CSS</li>
              </ul>
              <div className="project-links">
                <a href="#" aria-label="GitHub repository" className="project-icon-link">
                  <img src="/github.png" alt="GitHub" />
                </a>
              </div>
            </div>
            <div className="project-preview project-preview-right project-preview-fit">
              <div className="project-preview-inner">
                <img className="project-preview-image" src="/bevanda.jpg" alt="Bevanda project preview" />
              </div>
            </div>
          </article>

          {/* Project 2 — preview left, text right */}
          <article className="project-row">
            <div className="project-preview project-preview-fit">
              <div className="project-preview-inner">
                <img className="project-preview-image" src="/bev.png" alt="Yakap Patient Digital Charting System project preview" />
              </div>
            </div>
            <div className="project-info">
              <p className="project-label">#2</p>
              <h3 className="project-title">Yakap Patient Digital Charting System</h3>
              <div className="project-desc">
                <p>
                  A digital charting system for Yakap patients, enabling real-time updates, secure data storage,
                  and efficient management of patient records. Built with GoLanguage and React frontend.
                </p>
              </div>
              <ul className="project-tech-list" aria-label="Technologies used">
                <li>React</li>
                <li>GoLanguage</li>
                <li>SQLyog</li>
                <li>Tailwind CSS</li>
              </ul>
              <div className="project-links">
                <a href="#" aria-label="GitHub repository" className="project-icon-link">
                  <img src="/github.png" alt="GitHub" />
                </a>
              </div>
            </div>
          </article>
            {/* Project 3 — Order Management System (NEW) */}
  <article className="project-row project-row-text-first">
    <div className="project-info">
      <p className="project-label">#3</p>
      <h3 className="project-title">Bevanda Inventory and Booking System</h3>
      <div className="project-desc">
        <p>
          An inventory and booking system for Bevanda that streamlines the entire order lifecycle — from creation to completion.
          Includes order forms, basket management, real-time calculations, and CRUD operations for orders.
        </p>
      </div>
      <ul className="project-tech-list" aria-label="Technologies used">
        <li>React</li>
        <li>Django REST</li>
        <li>MySQL</li>
        <li>Tailwind</li>
      </ul>
      <div className="project-links">
        <a href="#" aria-label="GitHub repository" className="project-icon-link">
          <img src="/github.png" alt="GitHub" />
        </a>
        <a href="#" aria-label="Live demo" className="project-icon-link">
        </a>
      </div>
    </div>
    <div className="project-preview project-preview-right project-preview-fit">
      <div className="project-preview-inner">
        <img className="project-preview-image" src="/book.png" alt="Order Management System project preview" />
      </div>
    </div>
  </article>

        </section>
      </main>
    </div>
  );
};

export default App;