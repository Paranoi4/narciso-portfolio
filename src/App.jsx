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
     
    </a>
    <nav className="nav-links">
      <a href="#about"><span className="nav-number">01.</span> About</a>
      <a href="#skills"><span className="nav-number">02.</span> Skills</a>
      <a href="#experience"><span className="nav-number">03.</span> Experience</a>
      <a href="#projects"><span className="nav-number">04.</span> Work</a>
      <a href="#contact"><span className="nav-number">05.</span> Contact</a>
      <a href="/Narciso_Resume.pdf" download className="nav-resume">Resume</a>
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
              <a className="works-button" href="#projects">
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
            BS Information Technology graduate  |      <a>Ateneo de Davao University.</a>
          </p>

          <p className="about-copy">
           I'm Joseph Angelo Narciso, a BS Information Technology graduate from Ateneo de Davao University and an aspiring full-stack developer. I'm passionate about creating applications that solve real-world problems and improve people's lives. From healthcare systems to business management tools, I've developed solutions that make a difference. I'm committed to lifelong learning and constantly working to enhance my skills. 
          </p>

          <div className="about-highlights" aria-label="About me highlights">
            <div className="about-highlight-card">
              <span className="about-highlight-label">Education</span>
              <strong>BS Information Technology</strong>
            </div>

            <div className="about-highlight-card">
              <span className="about-highlight-label">Focus</span>
              <strong>Full-stack development</strong>
            </div>

            <div className="about-highlight-card">
              <span className="about-highlight-label">University</span>
              <strong>Ateneo de Davao University</strong>
            </div>
          </div>
        </section>

        <section id="skills" className="works-row">
          <h2>Skills & Technologies </h2>
<p className="skills-subheading">
    Technologies and tools I work with to build modern applications.
  </p>
         <div className="skills-grid" aria-label="Programming languages and technologies">
  <article className="skill-card skill-card-django">
    <p className="skill-name">Django</p>
    <div className="skill-icon" aria-hidden="true"><img src="/django.png" alt="Django" /></div>
    <span className="skill-tag">Backend</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-js">
    <p className="skill-name">JavaScript</p>
    <div className="skill-icon" aria-hidden="true"><img src="/javascript_icon_130900.png" alt="JavaScript" /></div>
    <span className="skill-tag">Frontend</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-go">
    <p className="skill-name">Golanguage</p>
    <div className="skill-icon" aria-hidden="true"><img src="/golang_logo_icon_171073.png" alt="Golanguage" /></div>
    <span className="skill-tag">Backend</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-mysql">
    <p className="skill-name">MySQL/SQLyog</p>
    <div className="skill-icon" aria-hidden="true"><img src="/mysql_original_wordmark_logo_icon_146417.png" alt="MySQL" /></div>
    <span className="skill-tag">Database</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-react">
    <p className="skill-name">React</p>
    <div className="skill-icon" aria-hidden="true">
      <img src="/react_original_logo_icon_146374.png" alt="React" />
    </div>
    <span className="skill-tag">Frontend</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-arduino">
    <p className="skill-name">Arduino</p>
    <div className="skill-icon" aria-hidden="true"><img src="/arduino_22429.png" alt="Arduino" /></div>
    <span className="skill-tag">Hardware</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-flutter">
    <p className="skill-name">Flutter</p>
    <div className="skill-icon" aria-hidden="true"><img src="/file_type_flutter_icon_130599.png" alt="Flutter" /></div>
    <span className="skill-tag">Mobile</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-figma">
    <p className="skill-name">Figma</p>
    <div className="skill-icon" aria-hidden="true"><img src="/figma.png" alt="Figma" /></div>
    <span className="skill-tag">Design</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-github">
    <p className="skill-name">GitHub</p>
    <div className="skill-icon" aria-hidden="true"><img src="/github.png" alt="GitHub" /></div>
    <span className="skill-tag">DevOps</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-python">
    <p className="skill-name">Python</p>
    <div className="skill-icon" aria-hidden="true"><img src="/python_18894.png" alt="Python" /></div>
    <span className="skill-tag">Backend</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-postgresql">
    <p className="skill-name">PostgreSQL</p>
    <div className="skill-icon" aria-hidden="true">🐘</div>
    <span className="skill-tag">Database</span>
    <span className="skill-accent"></span>
  </article>

  <article className="skill-card skill-card-gimp">
    <p className="skill-name">GIMP</p>
    <div className="skill-icon" aria-hidden="true"><img src="/gimp_icon_161279.png" alt="GIMP" /></div>
    <span className="skill-tag">Design</span>
    <span className="skill-accent"></span>
  </article>
</div>

{/* ===== AUTOMATIONS SECTION ===== */}
<div className="automations-section">
  <h3 className="automations-heading">Automations & AI Tools</h3>
  <p className="automations-subheading">
    AI-powered tools and automation platforms I use for development, coding, and workflow optimization.
  </p>
  
  <div className="automations-grid">
    {/* OpenAI */}
    <article className="automation-card">
      <div className="automation-icon" aria-hidden="true">
        <img src="/openai_logo_icon_248315.png" alt="OpenAI" />
      </div>
      <h4 className="automation-name">OpenAI</h4>
      
      <span className="automation-tag">AI</span>
    </article>

    {/* Claude */}
    <article className="automation-card">
      <div className="automation-icon" aria-hidden="true">
        <img src="/free-claude-icon-svg-download-png-14551541.webp" alt="Claude" />
      </div>
      <h4 className="automation-name">Claude</h4>
     
      <span className="automation-tag">AI</span>
    </article>

    {/* OpenCode */}
    <article className="automation-card">
      <div className="automation-icon" aria-hidden="true">
        <img src="/opencode-desktop-icon-OSkS5hfD.webp" alt="OpenCode" />
      </div>
      <h4 className="automation-name">OpenCode</h4>
     
      <span className="automation-tag">Coding</span>
    </article>

    {/* GitHub Copilot */}
    <article className="automation-card">
      <div className="automation-icon" aria-hidden="true">
        <img src="/github-copilot-white-icon.webp" alt="GitHub Copilot" />
      </div>
      <h4 className="automation-name">GitHub Copilot</h4>
   
      <span className="automation-tag">Coding</span>
    </article>

    {/* Stitch */}
    <article className="automation-card">
      <div className="automation-icon" aria-hidden="true">
        <img src="/Gemini_Generated_Image_8fe6248fe6248fe6.png" alt="Stitch" />
      </div>
      <h4 className="automation-name">Stitch</h4>
    
      <span className="automation-tag">UI</span>
    </article>

    {/* Gemini */}
    <article className="automation-card">
      <div className="automation-icon" aria-hidden="true">
        <img src="/google-gemini-icon.webp" alt="Gemini" />
      </div>
      <h4 className="automation-name">Gemini</h4>
    
      <span className="automation-tag">AI</span>
    </article>
  </div>
</div>
</section>

{/* ===== EXPERIENCE SECTION ===== */}
<section id="experience" className="experience-section">
  <h2 className="experience-heading">Experience</h2>
  
  <div className="experience-grid">
    {/* Experience 1 */}
         {/* Experience 3 */}
    <div className="experience-card">
      <div className="experience-image-wrapper">
        <img src="/PrimaryCareCheckupButton_BenefitsAndServices_v001.webp" alt="Bevanda Mobile Bar" />
      </div>
      <div className="experience-content">
        <div className="experience-date">2026 - Present</div>
        <h3 className="experience-title">Full-Stack Developer</h3>
        <p className="experience-company">SonSystems Software Solutions</p>
        <p className="experience-desc">
         Collaborative project for SonSystems Software Solutions, tasked with building a web application that allows doctors to manage their patients from anywhere within the hospital. The system enables healthcare providers to access patient records, update medical information, and manage treatment plans through a secure, web-based platform. The application aims to improve healthcare delivery by providing doctors with real-time access to patient data at their convenience.</p>
        <div className="experience-tags">
          <span className="experience-tag">Healthcare IT</span>
          <span className="experience-tag">Patient Management</span>
          <span className="experience-tag">Web Application</span>
        </div>
      </div>
    </div>
    {/* Experience 2 */}
    <div className="experience-card">
      <div className="experience-image-wrapper">
        <img src="/349573404_1217185065518326_677721316661352077_n.jpg" alt="Bevanda Mobile Bar" />
      </div>
      <div className="experience-content">
        <div className="experience-date">2026 </div>
        <h3 className="experience-title">Full-Stack Developer</h3>
        <p className="experience-company">Bevanda Mobile Bar</p>
        <p className="experience-desc">
         A solo project for Bevanda Mobile Bar, tasked with building a point-of-sale system for their newly opened bar in Davao. The POS system was designed to streamline daily operations, manage inventory, track sales, and generate revenue reports. The project involved creating a portable solution that could adapt to the dynamic needs of a mobile bar business, ensuring efficient order processing and accurate financial tracking.</p>
        <div className="experience-tags">
          <span className="experience-tag">Point-of-Sale</span>
          <span className="experience-tag">Inventory</span>
          <span className="experience-tag">Business Solutions</span>
        </div>
      </div>
    </div>
    <div className="experience-card">
      <div className="experience-image-wrapper">
        <img src="/ojt.jpg" alt="SonSystems Software Solutions" />
      </div>
      <div className="experience-content">
        <div className="experience-date">2025 - 2026</div>
        <h3 className="experience-title">Full-Stack Developer</h3>
        <p className="experience-company">SonSystems Software Solutions</p>
        <p className="experience-desc">
         Completed an OJT internship at SonSystems Software Solutions, where I worked on developing a digital charting system for Yakap patients. The project involved building a secure, web-based platform for healthcare providers to manage patient records, including PhilHealth details, medical histories, and treatment documentation. This experience enhanced my skills in full-stack development and provided valuable insight into healthcare IT systems. </p>
        <div className="experience-tags">
          <span className="experience-tag">Healthcare IT</span>
          <span className="experience-tag">Digital Charting</span>
          <span className="experience-tag">OJT</span>
        </div>
      </div>
    </div>

    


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
          A Django REST and React-powered POS system developed for Bevanda Mobile Bar. The platform features integrated inventory management with menu synchronization, portable receipt printer support, daily sales tracking, and revenue reporting. The system runs on a local PC server with tablets serving as the point-of-sale devices for on-the-go transactions.
        </p>
      </div>
      <ul className="project-tech-list" aria-label="Technologies used">
        <li>Django</li>
        <li>MySQL</li>
        <li>JavaScript</li>
        <li>Tailwind CSS</li>
      </ul>
      <div className="project-links">
        <a href="https://github.com/Paranoi4/bevanda-pos" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" className="project-icon-link">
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
         A digital charting system developed for Yakap patients during an OJT internship, built with GoLanguage and React. The system enables secure storage and real-time management of patient records, including detailed PhilHealth patient information. Features include patient data entry, digital charting, secure data storage, and efficient record management.
        </p>
      </div>
      <ul className="project-tech-list" aria-label="Technologies used">
        <li>React</li>
        <li>GoLanguage</li>
        <li>SQLyog</li>
        <li>Tailwind CSS</li>
      </ul>
      <div className="project-links">
        <a 
          href="https://github.com/110125agnes-pixel/OJT-ERA" 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="GitHub repository for Yakap Digital Charting" 
          className="project-icon-link"
        >
          <img src="/github.png" alt="GitHub" />
        </a>
      </div>
    </div>
  </article>

  {/* Project 3 — text left, preview right */}
  <article className="project-row project-row-text-first">
    <div className="project-info">
      <p className="project-label">#3</p>
      <h3 className="project-title">Inventory and Booking System</h3>
      <div className="project-desc">
        <p>
        A Django REST and React-based inventory and booking system for Bevanda Mobile Bar. The system integrates inventory management with event booking, allowing real-time tracking of products across both general stock and event-specific inventory. When an event is booked, the system automatically reserves the required products, ensuring seamless coordination between booking and inventory.</p>
      </div>
      <ul className="project-tech-list" aria-label="Technologies used">
        <li>React</li>
        <li>Django REST</li>
        <li>MySQL</li>
        <li>Tailwind CSS</li>
      </ul>
      <div className="project-links">
        <a href="https://github.com/Paranoi4/sia2" target="_blank" 
          rel="noopener noreferrer" 
          aria-label="GitHub repository for Bevanda Inventory and Booking System"  
          className="project-icon-link"
        >
          <img src="/github.png" alt="GitHub" />  
        </a>
      </div>
    </div>
    <div className="project-preview project-preview-right project-preview-fit">
      <div className="project-preview-inner">
        <img className="project-preview-image" src="/book.png" alt="Order Management System project preview" />
      </div>
    </div>
  </article>

{/* Project 4 — preview left, text right (same as Project #2) */}
<article className="project-row">
  <div className="project-preview project-preview-fit">
    <div className="project-preview-inner">
      <img className="project-preview-image" src="/ff.png" alt="Dormitory and Boarding house bill monitoring system project preview" />
    </div>
  </div>  
  <div className="project-info">
    <p className="project-label">#4</p>
    <h3 className="project-title">Dormitory and Boarding house bill monitoring system</h3>
    <div className="project-desc">
      <p>
       A Flutter and Firebase mobile application for dormitory and boarding house bill monitoring with Arduino IoT integration. The mobile app connects to ACS712 current sensors and G1/2 water flow sensors to automatically track electricity and water consumption in real-time, providing transparent billing, usage notifications, and force-off capabilities for property managers. Features include automated bill calculation, consumption history charts, scheduled reminders, and remote utility control. Designed to address the growing need for efficient rental management in urban areas while promoting energy conservation and timely payments.
      </p>
    </div>
    <ul className="project-tech-list" aria-label="Technologies used">
      <li>Dart</li>
      <li>Flutter</li>
      <li>Firebase</li>
      <li>Arduino</li>
    </ul>
    <div className="project-links">
      <a href="https://github.com/Rmdtanduyan/FINAL" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" className="project-icon-link">
        <img src="/github.png" alt="GitHub" />
      </a>
    </div>
  </div>
</article>  
 {/* Project 3 — text left, preview right */}
  <article className="project-row project-row-text-first">
    <div className="project-info">
      <p className="project-label">#5</p>
      <h3 className="project-title">Potfolio Website</h3>
      <div className="project-desc">
        <p>
          A custom portfolio website built from scratch using React and CSS. 
          Designed to showcase my development journey, featuring a dark aesthetic 
          with subtle animations, seamless navigation, and a responsive layout that 
          works across all devices.
        </p>
      </div>
      <ul className="project-tech-list" aria-label="Technologies used">
        <li>React</li>
        <li>Tailwind CSS</li>
      </ul>
      <div className="project-links">
        <a href="https://github.com/Paranoi4/narciso-portfolio" target="_blank" 
          rel="noopener noreferrer" 
          aria-label="GitHub repository for Bevanda Inventory and Booking System"  
          className="project-icon-link"
        >
          <img src="/github.png" alt="GitHub" />  
        </a>
      </div>
    </div>
    <div className="project-preview project-preview-right project-preview-fit">
      <div className="project-preview-inner">
        <img className="project-preview-image" src="/Screenshot 2026-07-14 231010.png" alt="Order Management System project preview" />
      </div>
    </div>
  </article>
  
  {/* Project 6 — preview left, text right */}
  <article className="project-row">
    <div className="project-preview project-preview-fit">
      <div className="project-preview-inner">
        <img className="project-preview-image" src="/733232945_1301646535387530_977744014934934643_n.png" alt="Yakap Patient Digital Charting System project preview" />
      </div>
    </div>
    <div className="project-info">
      <p className="project-label">#6</p>
      <h3 className="project-title">Yakap Doctor Digital Charting System (Ongoing)</h3>
      <div className="project-desc">
        <p>
         A digital charting system currently in development for Yakap doctors, built with GoLanguage, React, and SQLyog. The system is designed specifically for PhilHealth-accredited doctors to efficiently manage their patient records, including PhilHealth patient information, medical histories, and treatment documentation. Features include secure patient data entry, digital charting, real-time record management, and streamlined documentation for healthcare providers. Currently ongoing development with a focus on creating an intuitive interface for doctors to access and update patient information seamlessly.
        </p>
      </div>
      <ul className="project-tech-list" aria-label="Technologies used">
        <li>React</li>
        <li>GoLanguage</li>
        <li>SQLyog</li>
        <li>Tailwind CSS</li>
      </ul>
      <div className="project-links">
        <a 
          href="https://github.com/110125agnes-pixel/digital-charting-frontend" 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="GitHub repository for Yakap Digital Charting" 
          className="project-icon-link"
        >
          <img src="/github.png" alt="GitHub" />
        </a>
         <a 
          href="https://github.com/110125agnes-pixel/digital-charting-backend" 
          target="_blank" 
          rel="noopener noreferrer" 
          aria-label="GitHub repository for Yakap Digital Charting" 
          className="project-icon-link"
        >
          <img src="/github.png" alt="GitHub" />
        </a>
      </div>
    </div>
  </article>
</section>

{/* ===== CONTACT SECTION ===== */}
<section id="contact" className="contact-section-modern">
  <div className="contact-container">
    {/* Left side - Text content */}
    <div className="contact-left">
      <div className="contact-badge">AVAILABLE FOR PROJECTS</div>
      <h2 className="contact-heading-modern">
        Let's build <br />
        <span className="contact-heading-highlight">something</span> together
      </h2>
      <p className="contact-description">
        I'm currently looking for new opportunities and collaborations. Whether you have a question or just want to say hi, my inbox is always open.
      </p>

      <div className="contact-email-box">
        <div className="contact-email-row">
          <span className="contact-email-label">Personal Email</span>
          <a href="mailto:joseph.narciso@email.com" className="contact-email-address">
            joshnarcisoo@gmail.com
          </a>
        </div>
      </div>

      <div className="contact-social-handle-row">
      
      </div>
    </div>
{/* Right side - Social boxes 2x2 */}
<div className="contact-right">
  <a href="https://github.com/Paranoi4" target="_blank" rel="noopener noreferrer" className="contact-social-box">
    <img src="/github_111098.webp" alt="GitHub" className="contact-box-image" />
    <span className="contact-box-label">GitHub</span>
    <span className="contact-box-value">@Paranoi4</span>
  </a>

  <a href="https://www.linkedin.com/in/joseph-angelo-narciso-928ab3325/" target="_blank" rel="noopener noreferrer" className="contact-social-box">
    <img src="/1485482199-linkedin_78667.png" alt="LinkedIn" className="contact-box-image" />
    <span className="contact-box-label">LinkedIn</span>
    <span className="contact-box-value">@Joseph Angelo Narciso</span>
  </a>

  <a href="https://www.instagram.com/joshnarciso_/" target="_blank" rel="noopener noreferrer" className="contact-social-box">
    <img src="/3721672-instagram_108066.png" alt="Instagram" className="contact-box-image" />
    <span className="contact-box-label">Instagram</span>
    <span className="contact-box-value">@joshnarciso_</span>
  </a>

  <a href="https://www.facebook.com/josh.narciso.77/" target="_blank" rel="noopener noreferrer" className="contact-social-box">
    <img src="/meta_fb_communication_social_media_katana_facebook_icon_228415.png" alt="Facebook" className="contact-box-image" />
    <span className="contact-box-label">Facebook</span>
    <span className="contact-box-value">@Josh Narciso</span>
  </a>
</div>
  </div>

  <div className="contact-status">
    <span className="status-dot"></span>
    System Online & Ready
  </div>
</section>

        {/* ===== RESUME SECTION ===== */}
<section id="resume" className="resume-section">
  <h2 className="resume-heading">My Resume</h2>
  <p className="resume-subheading">
    Download my resume to learn more about my experience, skills, and qualifications.
  </p>
  <a href="/Narciso_Resume.pdf" download className="resume-download-button">
    <span className="resume-download-icon">📄</span>
    Download Resume (PDF)
    <span className="resume-download-arrow">↓</span>
  </a>
</section>
      </main>
    </div>
  );
};

export default App;