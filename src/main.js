import './style.css';
import aboutVisualSvg from './assets/about-visual.svg';
import loomisScreenshot from './assets/loomis-screenshot.png';

/* Data Store */
const PORTFOLIO_DATA = {
  personal: {
    name: "Daksh Chaudhary",
    role: "Full-Stack Developer",
    university: "Manipal University Jaipur",
    intro: "I am a B.Tech Computer Science & Engineering undergraduate at Manipal University Jaipur. I build practical software applications and explore full-stack development, artificial intelligence, and algorithms.",
    email: "chaudharydaksh1710@gmail.com",
    location: "Jaipur, India",
    github: "https://github.com",
    linkedin: "https://linkedin.com"
  },
  interests: [
    "Full-Stack Development",
    "Artificial Intelligence",
    "Data Structures & Algorithms",
    "Building Practical Software Applications"
  ],
  education: {
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Manipal University Jaipur",
    years: "2025–2029",
    details: "Focusing on core computer science foundations, Data Structures & Algorithms, Object-Oriented Software Design, Web Technologies, and AI concepts."
  },
  currentlyLearning: {
    statement: "Currently exploring Artificial Intelligence, Machine Learning, and Generative AI.",
    topics: ["Artificial Intelligence", "Machine Learning", "Generative AI"]
  },
  projects: [
    {
      id: "loomis",
      title: "Loomis — Student Job Prep Platform",
      category: "Full Stack",
      featured: true,
      description: "A student-focused placement preparation platform designed to help candidates prepare for interviews with structured study plans, DSA progress tracking, and mock practice questions.",
      tags: ["React", "REST APIs"],
      image: loomisScreenshot,
      githubUrl: "https://github.com/Dakshchaudhary1710/loomis",
      liveUrl: "https://loomis-omega.vercel.app"
    }
  ],
  skillGroups: [
    {
      category: "Programming Languages",
      items: [
        { name: "C++" },
        { name: "JavaScript" },
        { name: "Java" }
      ]
    },
    {
      category: "Frontend Development",
      items: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "React" }
      ]
    },
    {
      category: "Developer Tools",
      items: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "VS Code" }
      ]
    }
  ]
};

/* Shared icons */
const ARROW_RIGHT_ICON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;

/* Render Navbar */
function renderNavbar() {
  return `
    <nav class="navbar" aria-label="Primary">
      <div class="container navbar-container">
        <a href="#home" class="brand-logo">
          Daksh<span class="dot"></span>
        </a>
        <ul class="nav-links">
          <li><a href="#home" class="nav-link active">Home</a></li>
          <li><a href="#about" class="nav-link">About</a></li>
          <li><a href="#skills" class="nav-link">Skills</a></li>
          <li><a href="#projects" class="nav-link">Projects</a></li>
          <li><a href="#education" class="nav-link">Education</a></li>
          <li><a href="#contact" class="nav-link">Contact</a></li>
        </ul>
        <a href="#contact" class="btn-nav">Get in touch</a>
        <button class="mobile-toggle" id="mobile-toggle-btn" aria-label="Toggle Navigation" aria-expanded="false" aria-controls="mobile-drawer">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>
    </nav>
    <div class="mobile-drawer" id="mobile-drawer">
      <a href="#home" class="nav-link">Home</a>
      <a href="#about" class="nav-link">About</a>
      <a href="#skills" class="nav-link">Skills</a>
      <a href="#projects" class="nav-link">Projects</a>
      <a href="#education" class="nav-link">Education</a>
      <a href="#contact" class="nav-link">Contact</a>
      <a href="#contact" class="btn-primary" style="text-align: center;">Get in touch</a>
    </div>
  `;
}

/* Hero code window — built from PORTFOLIO_DATA so it never drifts from the rest of the site */
function renderHeroCodeWindow() {
  const p = PORTFOLIO_DATA.personal;
  const key = (v) => `<span class="tok-key">${v}</span>`;
  const str = (v) => `<span class="tok-str">"${v}"</span>`;
  const com = (v) => `<span class="tok-com">${v}</span>`;
  const kw = (v) => `<span class="tok-kw">${v}</span>`;

  
}

/* Render Hero Section */
function renderHero() {
  return `
    <section id="home" class="hero-section">
      <div class="hero-bg-glow"></div>
      <div class="container hero-grid">
        <div class="hero-content">
          <p class="hero-mono-label">Hi, my name is</p>
          <h1 class="hero-title">${PORTFOLIO_DATA.personal.name}</h1>
          <p class="hero-subtitle">${PORTFOLIO_DATA.personal.role}</p>
          <div class="hero-tagline-box">
            <h2 class="hero-tagline">Ideas are better when they work.</h2>
          </div>
          <div class="hero-actions">
            <a href="#projects" class="btn-primary">
              View Projects
              ${ARROW_RIGHT_ICON}
            </a>
            <a href="#contact" class="btn-secondary">Get in touch</a>
          </div>
          <div class="hero-tech-strip">
            <p class="tech-strip-label">Core Technologies</p>
            <ul class="tech-strip-icons">
              <li class="tech-icon-item">React</li>
              <li class="tech-icon-item">JavaScript</li>
              <li class="tech-icon-item">C++</li>
              <li class="tech-icon-item">Java</li>
            </ul>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="tech-float-scene">
            <!-- Light dot grid background -->
            <svg class="tech-float-grid" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <pattern id="dotgrid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="rgba(100,255,218,0.07)"/>
              </pattern>
              <rect width="400" height="400" fill="url(#dotgrid)"/>
            </svg>
            <!-- Connecting lines SVG -->
            <svg class="tech-float-lines" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <line x1="200" y1="130" x2="310" y2="200" stroke="rgba(100,255,218,0.1)" stroke-width="1" stroke-dasharray="4 4"/>
              <line x1="200" y1="130" x2="90" y2="210" stroke="rgba(100,255,218,0.1)" stroke-width="1" stroke-dasharray="4 4"/>
              <line x1="200" y1="130" x2="200" y2="300" stroke="rgba(100,255,218,0.07)" stroke-width="1" stroke-dasharray="4 4"/>
              <line x1="310" y1="200" x2="260" y2="310" stroke="rgba(100,255,218,0.07)" stroke-width="1" stroke-dasharray="4 4"/>
            </svg>
            <!-- React — large, top center -->
            <div class="tech-card tech-card--lg float-a" style="top:4%;left:38%;">
              <div class="tech-card-icon">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none"><circle cx="12" cy="12" r="2.5" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" stroke-width="1.5" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" stroke-width="1.5" transform="rotate(90 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" stroke-width="1.5" transform="rotate(150 12 12)"/></svg>
              </div>
              <span class="tech-card-name">React</span>
            </div>
            <!-- JavaScript — medium, right upper -->
            <div class="tech-card tech-card--md float-b" style="top:22%;right:4%;">
              <div class="tech-card-icon">
                <svg viewBox="0 0 24 24" width="22" height="22"><rect width="24" height="24" rx="4" fill="#F7DF1E"/><text x="12" y="17" font-size="11" font-family="sans-serif" font-weight="bold" text-anchor="middle" fill="#000">JS</text></svg>
              </div>
              <span class="tech-card-name">JavaScript</span>
            </div>
            <!-- C++ — small, top right -->
            <div class="tech-card tech-card--sm float-b" style="top:8%;right:10%;">
              <div class="tech-card-icon">
                <svg viewBox="0 0 24 24" width="18" height="18"><path fill="#00599C" d="M12 2L2 7v10l10 5 10-5V7L12 2zm-1 14.5c-2.5 0-4.5-1.8-4.5-4.5s2-4.5 4.5-4.5c1.4 0 2.6.6 3.4 1.6l-1.5 1.2c-.4-.6-1.1-1-1.9-1-1.5 0-2.6 1.2-2.6 2.7s1.1 2.7 2.6 2.7c.8 0 1.5-.4 1.9-1l1.5 1.2c-.8 1-2 1.6-3.4 1.6zm7-3.5h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1zm3 0h-1v1h-1v-1h-1v-1h1v-1h1v1h1v1z"/></svg>
              </div>
              <span class="tech-card-name">C++</span>
            </div>
            <!-- Java — small, bottom left -->
            <div class="tech-card tech-card--sm float-c" style="bottom:14%;left:14%;">
              <div class="tech-card-icon">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#5382A1" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>
              </div>
              <span class="tech-card-name">Java</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* Render About Me Section */
function renderAbout() {
  return `
    <section id="about" class="about-section reveal">
      <div class="container">
        <div class="section-header about-section-header">
          <span class="section-eyebrow">// About</span>
          <h2 class="section-title">About Me</h2>
        </div>
        <div class="about-grid">
          <div class="about-left">
            <p class="about-text">
              I build software to understand how it works — from the interface down to the data layer. My focus is full-stack development and data structures &amp; algorithms, with C++ as my primary language for problem-solving. I work on projects that connect frontend, backend, and databases, and I explore where AI fits in without overreaching. I learn by building, not by collecting technologies.
            </p>
            <p class="about-philosophy">Ideas are better when they work.</p>
          </div>
          <div class="about-right">
            <img src="${aboutVisualSvg}" alt="Software engineering workspace — full-stack development, DSA, and system architecture" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  `;
}

/* Render Skills Section — Scroll-Controlled Rotating Typography Wheel */
function renderSkills() {
  const flatSkills = PORTFOLIO_DATA.skillGroups.flatMap(group =>
    group.items.map(item => ({ name: item.name, category: group.category }))
  );

  return `
    <section id="skills" class="skills-section">
      <div class="skills-wheel-track" id="skills-wheel-track">
        <div class="skills-wheel-stage">
          <div class="container skills-wheel-layout">
            <div class="skills-wheel-info">
              <span class="section-eyebrow">// Skills</span>
              <h2 class="section-title">Tech Stack</h2>
              <div class="skills-wheel-meta">
                <span class="skills-wheel-counter" id="skills-wheel-counter">01 / 0${flatSkills.length}</span>
                <span class="skills-wheel-category" id="skills-wheel-category">${flatSkills[0].category}</span>
              </div>
              <p class="skills-wheel-hint">Scroll to rotate through technologies</p>
              <div class="skills-wheel-groups" aria-label="Skill categories">
                ${PORTFOLIO_DATA.skillGroups.map(group => `
                  <div class="skills-wheel-group">
                    <span class="skills-wheel-group-label">${group.category}</span>
                    <div class="skills-wheel-group-items">
                      ${group.items.map(item => {
                        const globalIdx = flatSkills.findIndex(s => s.name === item.name);
                        return `<button type="button" class="skills-index-btn${globalIdx === 0 ? ' is-active' : ''}" data-skill-index="${globalIdx}">${item.name}</button>`;
                      }).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="skills-wheel-viewport" aria-label="Rotating skills wheel">
              <svg class="skills-wheel-arc" viewBox="0 0 360 520" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="wheelFocusGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#FB923C" />
                    <stop offset="100%" stop-color="#38BDF8" />
                  </linearGradient>
                </defs>
                <path d="M 290 20 A 320 320 0 0 0 290 500" stroke="rgba(148, 163, 184, 0.14)" stroke-width="1" stroke-dasharray="3 5" />
                <circle cx="56" cy="260" r="3" fill="url(#wheelFocusGrad)" />
              </svg>
              <ul class="skills-wheel-list" id="skills-wheel-list">
                ${flatSkills.map((skill, idx) => `
                  <li class="skills-wheel-item${idx === 0 ? ' is-active' : ''}" data-skill-index="${idx}" data-category="${skill.category}">
                    <button type="button" class="skills-wheel-btn" data-skill-index="${idx}" aria-current="${idx === 0 ? 'true' : 'false'}">
                      <span class="skills-wheel-text">${skill.name}</span>
                    </button>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* Render Projects Section */
function renderProjects() {
  const loomis = PORTFOLIO_DATA.projects[0];
  return `
    <section id="projects" class="projects-section reveal">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">// Projects</span>
          <h2 class="section-title">Featured Project</h2>
          <p class="section-subtitle">A practical software project designed and built for real-world placement preparation.</p>
        </div>

        <div class="projects-featured-container">
          <div class="project-card featured">
            <div class="project-image-box">
              <img src="${loomis.image}" alt="${loomis.title}" loading="lazy" />
            </div>
            <div class="project-content">
              <div>
                <span class="featured-badge">Primary Project</span>
                <h3 class="project-title">${loomis.title}</h3>
                <p class="project-description">${loomis.description}</p>
                <div class="project-tags">
                  ${loomis.tags.map(t => `<span class="badge-tag">${t}</span>`).join('')}
                </div>
              </div>
              <div class="project-footer">
                <a href="${loomis.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                  View Project
                  ${ARROW_RIGHT_ICON}
                </a>
                <a href="${loomis.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  GitHub Repository
                  ${ARROW_RIGHT_ICON}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* Render Education Section */
function renderEducation() {
  const edu = PORTFOLIO_DATA.education;
  return `
    <section id="education" class="education-section reveal">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">// Education</span>
          <h2 class="section-title">Education</h2>
          <p class="section-subtitle">Academic program and university background.</p>
        </div>
        <div class="education-card">
          <div class="education-header">
            <div>
              <span class="education-years">${edu.years}</span>
              <h3 class="education-degree">${edu.degree}</h3>
              <div class="education-institution">${edu.institution}</div>
            </div>
            <div class="education-icon-box">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            </div>
          </div>
          <p class="education-details">${edu.details}</p>
        </div>
      </div>
    </section>
  `;
}

/* Render Currently Learning Section (defined but not mounted, same as before) */
function renderCurrentlyLearning() {
  const learning = PORTFOLIO_DATA.currentlyLearning;
  return `
    <section id="learning" class="learning-section reveal">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">// Learning</span>
          <h2 class="section-title">Currently Learning</h2>
          <p class="section-subtitle">Areas of study and technology I am currently exploring.</p>
        </div>
        <div class="learning-card">
          <div class="learning-icon">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </div>
          <h3 class="learning-statement font-serif">
            "${learning.statement}"
          </h3>
          <div class="learning-topics">
            ${learning.topics.map(t => `
              <span class="badge-tag">
                <span style="width: 5px; height: 5px; background-color: var(--color-accent); border-radius: 50%; display: inline-block; flex-shrink: 0;"></span>
                ${t}
              </span>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

/* Render Contact Section */
function renderContact() {
  return `
    <section id="contact" class="contact-section reveal">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-left">
            <span class="section-eyebrow">// Contact</span>
            <h2 class="section-title">Let's Connect</h2>
            <p class="section-subtitle">
              Feel free to reach out regarding software projects, academic discussions, or tech collaborations.
            </p>
            <div class="contact-info-list">
              <div class="contact-info-item">
                <div class="contact-info-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <div class="contact-info-label">Email</div>
                  <div class="contact-info-value">${PORTFOLIO_DATA.personal.email}</div>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-icon">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <div class="contact-info-label">Location</div>
                  <div class="contact-info-value">${PORTFOLIO_DATA.personal.location}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="contact-right">
            <div class="contact-form-card">
              <form id="contact-form">
                <div class="form-group">
                  <label class="form-label" for="contact-name">Your Name</label>
                  <input type="text" id="contact-name" class="form-control" placeholder="e.g. Alex Smith" required />
                </div>
                <div class="form-group">
                  <label class="form-label" for="contact-email">Your Email</label>
                  <input type="email" id="contact-email" class="form-control" placeholder="alex@example.com" required />
                </div>
                <div class="form-group">
                  <label class="form-label" for="contact-message">Message</label>
                  <textarea id="contact-message" class="form-control" placeholder="How can I help you?" required></textarea>
                </div>
                <button type="submit" class="btn-primary" style="width: 100%;">
                  Send Message
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <!-- Wave transition -->
      <div class="wave-transition" aria-hidden="true">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60C240 100 480 20 720 60C960 100 1200 20 1440 60V120H0V60Z" fill="#111827"/>
        </svg>
      </div>
    </section>
  `;
}

/* Render Footer */
function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">${PORTFOLIO_DATA.personal.name}</div>
            <div class="footer-tagline">Manipal University Jaipur • B.Tech Computer Science</div>
          </div>
          <div class="footer-socials">
            <a href="${PORTFOLIO_DATA.personal.github}" target="_blank" rel="noopener noreferrer" class="social-icon-link" aria-label="GitHub">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            </a>
            <a href="${PORTFOLIO_DATA.personal.linkedin}" target="_blank" rel="noopener noreferrer" class="social-icon-link" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="mailto:${PORTFOLIO_DATA.personal.email}" class="social-icon-link" aria-label="Email">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </a>
          </div>
        </div>
        <div class="footer-bottom">
          <div>&copy; ${new Date().getFullYear()} ${PORTFOLIO_DATA.personal.name}. All rights reserved.</div>
          <div>Undergraduate Developer Portfolio</div>
        </div>
      </div>
    </footer>
    <div class="toast-notification" id="toast-notification" role="status" aria-live="polite">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#10B981" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span id="toast-message">Message sent successfully!</span>
    </div>
  `;
}

/* App Initialization */
function initApp() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    ${renderNavbar()}
    <main>
      ${renderHero()}
      ${renderAbout()}
      ${renderSkills()}
      ${renderProjects()}
      ${renderEducation()}
      ${renderContact()}
    </main>
    ${renderFooter()}
  `;

  attachEventListeners();
}

/* Event Handler Bindings */
function attachEventListeners() {
  // Mobile drawer toggle
  const toggleBtn = document.querySelector('#mobile-toggle-btn');
  const drawer = document.querySelector('#mobile-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Contact form submission
  const contactForm = document.querySelector('#contact-form');
  const toast = document.querySelector('#toast-notification');
  const toastMsg = document.querySelector('#toast-message');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.querySelector('#contact-name').value;
      if (toast && toastMsg) {
        toastMsg.textContent = `Thank you, ${name}! Your message has been sent.`;
        toast.classList.add('show');
        contactForm.reset();
        setTimeout(() => {
          toast.classList.remove('show');
        }, 4000);
      }
    });
  }

  // Navigation active state on scroll (throttled with rAF)
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let ticking = false;

  function updateActiveLink() {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionBottom = sectionTop + section.offsetHeight;
      if (scrollY > sectionTop && scrollY <= sectionBottom) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateActiveLink);
      ticking = true;
    }
  }, { passive: true });

  // Navbar scrolled state
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onNavScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onNavScroll, { passive: true });
    onNavScroll();
  }

  // Scroll-reveal: fade sections in as they enter the viewport
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
    );
    revealEls.forEach(el => revealObserver.observe(el));
  }

  // Scroll-controlled rotating typography wheel for Skills
  initSkillsWheel();
}

function initSkillsWheel() {
  const track = document.querySelector('#skills-wheel-track');
  const list = document.querySelector('#skills-wheel-list');
  const counterEl = document.querySelector('#skills-wheel-counter');
  const categoryEl = document.querySelector('#skills-wheel-category');
  if (!track || !list) return;

  const items = Array.from(list.querySelectorAll('.skills-wheel-item'));
  const indexBtns = Array.from(document.querySelectorAll('.skills-index-btn'));
  const total = items.length;
  if (!total) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let targetIndex = 0;
  let currentIndex = 0;
  let rafId = null;

  function applyWheelLayout(progressIndex) {
    const isMobile = window.innerWidth <= 768;
    const radius = isMobile ? 210 : 340;
    const angleStep = isMobile ? 0.34 : 0.37;
    const activeIdx = Math.max(0, Math.min(total - 1, Math.round(progressIndex)));

    items.forEach((item, i) => {
      const delta = i - progressIndex;
      const angle = delta * angleStep;
      const x = radius * (1 - Math.cos(angle));
      const y = radius * Math.sin(angle);
      const rotDeg = (angle * 180 / Math.PI) * 0.42;
      const dist = Math.abs(delta);
      const scale = Math.max(0.7, 1 - dist * 0.085);
      const opacity = dist > 3.5 ? 0 : Math.max(0.14, 1 - dist * 0.27);

      item.style.transform = `translate3d(${x.toFixed(1)}px, calc(-50% + ${y.toFixed(1)}px), 0) rotate(${rotDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      item.style.opacity = opacity.toFixed(3);
      item.style.pointerEvents = opacity < 0.08 ? 'none' : 'auto';

      const isActive = i === activeIdx;
      item.classList.toggle('is-active', isActive);
      const btn = item.querySelector('.skills-wheel-btn');
      if (btn) btn.setAttribute('aria-current', String(isActive));
    });

    indexBtns.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === activeIdx);
    });

    if (counterEl) {
      counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
    if (categoryEl) {
      categoryEl.textContent = items[activeIdx].dataset.category || '';
    }
  }

  function updateTargetFromScroll() {
    const rect = track.getBoundingClientRect();
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) {
      targetIndex = 0;
      return;
    }
    const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
    targetIndex = raw * (total - 1);
  }

  function tick() {
    const diff = targetIndex - currentIndex;
    if (Math.abs(diff) < 0.002) {
      currentIndex = targetIndex;
      applyWheelLayout(currentIndex);
      rafId = null;
      return;
    }
    currentIndex += diff * 0.16;
    applyWheelLayout(currentIndex);
    rafId = window.requestAnimationFrame(tick);
  }

  function scheduleRender() {
    if (prefersReducedMotion) {
      currentIndex = targetIndex;
      applyWheelLayout(currentIndex);
      return;
    }
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  if (!prefersReducedMotion) {
    window.addEventListener('scroll', () => {
      updateTargetFromScroll();
      scheduleRender();
    }, { passive: true });
  }

  window.addEventListener('resize', () => {
    if (!prefersReducedMotion) updateTargetFromScroll();
    applyWheelLayout(currentIndex);
  }, { passive: true });

  // Allow clicking any skill in the wheel or index to focus/scroll to it
  document.querySelectorAll('[data-skill-index]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-skill-index'));
      if (Number.isNaN(idx)) return;
      if (prefersReducedMotion) {
        targetIndex = idx;
        currentIndex = idx;
        applyWheelLayout(idx);
        return;
      }
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const trackTop = window.scrollY + track.getBoundingClientRect().top;
        const targetScroll = trackTop + (idx / (total - 1)) * scrollable;
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    });
  });

  if (!prefersReducedMotion) updateTargetFromScroll();
  currentIndex = targetIndex;
  applyWheelLayout(currentIndex);
}

/* Run App */
initApp();