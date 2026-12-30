import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "Mini Netflix",
    category: "MOVIE DISCOVERY",
    description:
      "A movie browsing experience built with React and the TMDB API, with a personal watchlist saved in the browser.",
    stack: ["React", "Vite", "TMDB API"],
    github: "https://github.com/barath1307/mini-netflix",
    demo: "https://mini-netflix-omega.vercel.app/",
    demoLabel: "Live demo",
  },
  {
    number: "02",
    name: "FixMyArea",
    category: "COMMUNITY PLATFORM",
    description:
      "A web project focused on helping people report and follow local community issues.",
    stack: ["React", "JavaScript", "API"],
    github: "https://github.com/barath1307/FixMyArea",
  },
  {
    number: "03",
    name: "Role-Based RAG",
    category: "AI / DOCUMENT Q&A",
    description:
      "A role-aware document question-answering project using retrieval-augmented generation and Qdrant.",
    stack: ["Python", "Streamlit", "Qdrant"],
    github: "https://github.com/barath1307/role-based-rag-Qdrant",
  },
];

const skillGroups = [
  { label: "FRONTEND", skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"] },
  { label: "BACKEND & DATABASE", skills: ["Node.js", "Express.js", "PHP", "MySQL", "MongoDB"] },
  { label: "TOOLS & CLOUD", skills: ["Git", "GitHub", "VS Code", "AWS Fundamentals"] },
];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">B.</span>
            <span>BARATH<span className="brand-muted">KUMAR</span></span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>

          <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                {item}
              </a>
            ))}
            <a
              className="nav-resume"
              href="https://github.com/barath1307"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowIcon />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Barath Kumar<span className="name-period">.</span></h1>
            <h2>Web Developer <span className="hero-slash">/</span> Building for the web</h2>
            <p className="hero-description">
              I create clean, responsive web experiences and enjoy turning ideas
              into useful digital products with JavaScript and modern web technologies.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowIcon /></a>
              <a className="button button-quiet" href="#contact">Let's connect</a>
            </div>
            <div className="hero-footnote">
              <span>BASED IN INDIA</span><i /> <span>FRONTEND · WEB DEVELOPMENT</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Decorative graphic">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core"><span>B</span></div>
            <span className="art-tag tag-top">CREATIVE<br />DEVELOPMENT</span>
            <span className="art-tag tag-bottom">LEARN · BUILD · GROW</span>
            <span className="art-cross cross-one">+</span>
            <span className="art-cross cross-two">+</span>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-layout">
            <div>
              <p className="section-index">01 / ABOUT</p>
              <h2 className="section-heading">A little about<br /><em>what I do.</em></h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                I’m a Computer Science graduate with an interest in building
                thoughtful, user-friendly web applications.
              </p>
              <p>
                I work with frontend technologies such as HTML, CSS, JavaScript
                and React, and I’m familiar with backend development and databases.
                I like learning by building projects, improving the details, and
                making the experience work across screen sizes.
              </p>
              <div className="education-line">
                <span className="education-icon">✳</span>
                <div><strong>B.Tech — Computer Science & Engineering (AI)</strong><small>Dr. M.G.R. Educational and Research Institute · 2022–2026</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <div className="section-topline">
              <div><p className="section-index">02 / TOOLKIT</p><h2 className="section-heading">Tools of my<br /><em>trade.</em></h2></div>
              <p className="section-aside">Technologies I’ve worked with while learning, experimenting and building projects.</p>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group, index) => (
                <article className="skill-group" key={group.label}>
                  <span className="skill-number">0{index + 1}</span>
                  <h3>{group.label}</h3>
                  <div className="skill-chips">
                    {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-topline project-heading">
              <div><p className="section-index">03 / SELECTED WORK</p><h2 className="section-heading">Things I’ve<br /><em>put into code.</em></h2></div>
              <p className="section-aside">A selection of projects that reflect my curiosity and hands-on learning.</p>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-row" key={project.number}>
                  <span className="project-number">{project.number}</span>
                  <div className="project-main">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  </div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">Source code <ArrowIcon /></a>
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live preview <ArrowIcon /></a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <p className="section-index">04 / GET IN TOUCH</p>
            <p className="contact-overline">HAVE A PROJECT OR AN OPPORTUNITY?</p>
            <h2>Let’s make<br /><em>something useful.</em></h2>
            <p className="contact-description">
              I’m always open to connecting with people, discussing ideas and
              exploring web development opportunities.
            </p>
            <div className="contact-actions">
              <a className="button button-primary" href="https://github.com/barath1307" target="_blank" rel="noreferrer">Find me on GitHub <ArrowIcon /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#home"><span className="brand-mark">B.</span><span>BARATH<span className="brand-muted">KUMAR</span></span></a>
          <p>Designed & built with care · React + Vite</p>
          <a className="back-top" href="#home">BACK TO TOP ↑</a>
          <small>© {new Date().getFullYear()} Barath Kumar</small>
        </div>
      </footer>
    </div>
  );
}

export default App;
