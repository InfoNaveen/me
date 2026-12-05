import { Suspense, lazy, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROJECTS, SKILLS, HACKATHONS, LINKS } from './data.js'

/* Lazy-load the WebGL bundle: devices that get the static
   fallback never download three.js at all. */
const Scene3D = lazy(() => import('./components/Scene3D.jsx'))

gsap.registerPlugin(ScrollTrigger)

/* ─── Feature detection for the 3D scene ───
   Render the WebGL scene only on capable devices that
   haven't asked for reduced motion; otherwise a static
   CSS backdrop keeps the visual identity. */
function useSceneEnabled() {
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktop = window.matchMedia('(min-width: 768px)').matches
    const webgl = (() => {
      try {
        const canvas = document.createElement('canvas')
        return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
      } catch { return false }
    })()
    setEnabled(!reduced && desktop && webgl)
  }, [])
  return enabled
}

const GITHUB_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
)
const LINKEDIN_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
)
const MAIL_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
)

function ProjectCard({ project, featured }) {
  return (
    <article className={`project-card ${featured ? 'featured' : ''} accent-${project.accent}`}>
      <div className="project-head">
        <div>
          <h3>{project.title}</h3>
          <p className="project-tagline">{project.tagline}</p>
        </div>
        {featured && <span className="project-featured-mark">Featured</span>}
      </div>
      <p className="project-desc">{project.description}</p>
      <div className="tech-tags">
        {project.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}
      </div>
      <div className="project-links">
        <a href={project.repo} target="_blank" rel="noopener noreferrer">
          {GITHUB_ICON} Repository
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="demo-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            Live Demo
          </a>
        )}
      </div>
    </article>
  )
}

function App() {
  const [navScrolled, setNavScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const sceneEnabled = useSceneEnabled()

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      // Hero fades out as user scrolls away — scrub is fine here because
      // it starts visible (opacity 1) and the scrub only dims it.
      gsap.to('.hero-content', {
        opacity: 0,
        y: -60,
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: '55% top', scrub: 1.5 },
      })

      // Panels slide up once — NO scrub so they are never stuck invisible.
      document.querySelectorAll('.floating-panel').forEach((panel) => {
        gsap.fromTo(panel,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        )
      })

      // Project cards stagger in — also one-shot, no scrub.
      const projCards = document.querySelectorAll('.project-card')
      if (projCards.length) {
        gsap.fromTo(projCards,
          { opacity: 0, y: 32 },
          {
            opacity: 1, y: 0,
            stagger: 0.07,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.projects-grid',
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        )
      }
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const featured = PROJECTS.filter((p) => p.featured)
  const rest = PROJECTS.filter((p) => !p.featured)

  return (
    <>
      {/* ─── 3D Canvas (desktop, motion-allowed) ─── */}
      <div className={`canvas-container ${sceneEnabled ? '' : 'is-static'}`} aria-hidden="true">
        {sceneEnabled ? (
          <Suspense fallback={<div className="static-backdrop" />}>
            <Scene3D />
          </Suspense>
        ) : (
          <div className="static-backdrop" />
        )}
      </div>

      <div className="grain-overlay" aria-hidden="true" />

      {/* ─── Navigation ─── */}
      <nav className={`nav ${navScrolled ? 'scrolled' : ''}`} aria-label="Main">
        <div className="nav-inner">
          <a href="#hero" className="nav-logo">naveen<span>.patil</span></a>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><a href="#about" onClick={closeMenu}>About</a></li>
            <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
            <li><a href="#experience" onClick={closeMenu}>Experience</a></li>
            <li><a href="#contact" className="nav-cta-btn" onClick={closeMenu}>Contact</a></li>
          </ul>
          <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className="scroll-content">

        {/* ═══ HERO ═══ */}
        <section className="hero-section" id="hero">
          <div className="hero-content">
            <p className="hero-kicker">Naveen Patil · Applied AI Engineer · AI Security</p>
            <h1>
              Generating is cheap.{' '}
              <span className="gradient-text">Trusting is the work.</span>
            </h1>
            <p className="hero-subtitle">
              I build applied AI systems, secure agent architectures, and developer-focused
              products. Currently a computer science student in Bengaluru, founder of OASIS,
              and focused on making AI agents verifiable and safe at the tool boundary.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                View Projects
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
              </a>
              <a href="#contact" className="btn-secondary">Contact Me</a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="btn-secondary icon-btn" aria-label="GitHub profile">{GITHUB_ICON}</a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary icon-btn" aria-label="LinkedIn profile">{LINKEDIN_ICON}</a>
            </div>
          </div>
          <div className="scroll-indicator" aria-hidden="true">
            <div className="scroll-indicator-line" />
            Scroll
          </div>
        </section>

        {/* ═══ ABOUT ═══ */}
        <section className="immersive-section" id="about">
          <div className="floating-panel">
            <div className="panel-inner">
              <p className="section-label">About</p>
              <h2 className="section-title">An engineer who treats trust as a feature.</h2>
              <div className="about-grid">
                <div className="about-text">
                  <p>
                    I'm Naveen Patil, a computer science engineering student at AMC Engineering
                    College, Bengaluru (B.E. CSE, expected 2028). Most of my work sits where AI
                    systems meet their failure modes: agents that can be manipulated through the
                    data they read, code scanners that need reasoning rather than pattern lists,
                    and document pipelines that must prove their numbers are real.
                  </p>
                  <p>
                    The engineering problems that pull me in are agent evaluation, deterministic
                    policy enforcement, prompt-injection defence, and getting AI to explain
                    itself well enough to be held accountable. I build locally first, test what
                    I claim, and write up what the evidence supports.
                  </p>
                  <p>
                    I also founded OASIS, a student technology studio, where I build and ship
                    digital products end to end.
                  </p>
                </div>
                <aside className="about-facts">
                  <div className="fact">
                    <span className="fact-label">Education</span>
                    <span className="fact-value">B.E. Computer Science &amp; Engineering</span>
                    <span className="fact-sub">AMC Engineering College, Bengaluru · Class of 2028</span>
                  </div>
                  <div className="fact">
                    <span className="fact-label">Founder</span>
                    <span className="fact-value">OASIS</span>
                    <span className="fact-sub"><a href={LINKS.oasis} target="_blank" rel="noopener noreferrer">oasis.org.in</a></span>
                  </div>
                  <div className="fact">
                    <span className="fact-label">Focus</span>
                    <span className="fact-sub">Applied AI · Agent architectures · AI security · Agent evaluation · Developer tools</span>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ SELECTED WORK ═══ */}
        <section className="immersive-section" id="projects">
          <div className="floating-panel">
            <div className="panel-inner">
              <p className="section-label">Selected Work</p>
              <h2 className="section-title">Systems I've built and actually tested.</h2>
              <p className="section-desc">
                Each project links to its repository. Facts below come from the code and
                documentation, not marketing.
              </p>
              <div className="projects-grid">
                {featured.map((p) => <ProjectCard key={p.title} project={p} featured />)}
              </div>
              <div className="projects-grid secondary">
                {rest.map((p) => <ProjectCard key={p.title} project={p} />)}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ EXPERIENCE ═══ */}
        <section className="immersive-section" id="experience">
          <div className="floating-panel">
            <div className="panel-inner">
              <p className="section-label">Experience &amp; Entrepreneurship</p>
              <h2 className="section-title">Founder, OASIS</h2>
              <div className="experience-card">
                <div className="experience-head">
                  <h3>OASIS</h3>
                  <a href={LINKS.oasis} target="_blank" rel="noopener noreferrer" className="experience-link">
                    oasis.org.in
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                </div>
                <p className="experience-role">Founder · A Student Technology Studio</p>
                <p className="experience-desc">
                  OASIS is a technology initiative focused on building digital products and
                  delivering practical technology solutions. I founded it to turn ideas into
                  shipped software — from concept through design, implementation and delivery.
                </p>
              </div>

              <h3 className="subsection-title">Hackathons &amp; competition builds</h3>
              <p className="section-desc">
                Projects built and submitted for these events — details verifiable in each
                repository.
              </p>
              <div className="recognition-grid">
                {HACKATHONS.map((h) => (
                  <div key={h.event} className="recognition-card">
                    <h4>{h.event}</h4>
                    <p>{h.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ SKILLS ═══ */}
        <section className="immersive-section" id="skills">
          <div className="floating-panel">
            <div className="panel-inner">
              <p className="section-label">Technical Skills</p>
              <h2 className="section-title">Tools I use, backed by shipped work.</h2>
              <div className="skills-grid">
                {SKILLS.map((s) => (
                  <div key={s.group} className="skill-group">
                    <h4>{s.group}</h4>
                    <ul>
                      {s.items.map((i) => <li key={i}>{i}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CONTACT ═══ */}
        <section className="cta-section" id="contact">
          <div className="cta-content">
            <h2>Let's build something <span className="gradient-text">worth trusting.</span></h2>
            <p className="cta-subtitle">
              I'm open to collaborations, internships, and interesting problems in applied AI
              and AI security. The fastest way to reach me is email or LinkedIn.
            </p>
            <div className="cta-buttons">
              <a href={`mailto:${LINKS.email}`} className="cta-btn primary">
                {MAIL_ICON}
                Email Me
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="cta-btn">
                {LINKEDIN_ICON}
                LinkedIn
              </a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="cta-btn">
                {GITHUB_ICON}
                GitHub
              </a>
            </div>
          </div>
        </section>

        {/* ═══ FOOTER ═══ */}
        <footer className="footer">
          <p>© {new Date().getFullYear()} Naveen Patil · Applied AI Engineer · <a href={LINKS.oasis} target="_blank" rel="noopener noreferrer">OASIS</a></p>
        </footer>

      </div>
    </>
  )
}

export default App
