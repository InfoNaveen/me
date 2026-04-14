import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Scene3D from './components/Scene3D'

gsap.registerPlugin(ScrollTrigger)

/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */

const PROJECTS = [
  {
    icon: '🔐', title: 'DevSentinel AI',
    problem: 'AI-generated code ships with critical vulnerabilities that manual review can\'t catch at scale.',
    solution: 'Multi-agent LLM pipeline that red-teams, audits, and auto-patches code before deployment.',
    tech: ['Next.js', 'TypeScript', 'Gemini 1.5 Pro', 'Snyk API', 'Supabase', 'Azure AI'],
    link: 'https://github.com/InfoNaveen/DEVSENTINEL-AI',
  },
  {
    icon: '🛡', title: 'Startup Surakshate',
    problem: 'Startups ship fast but can\'t afford enterprise security audits — leaving critical gaps.',
    solution: 'AI cybersecurity engine that scans apps and websites, delivers severity-based fix plans 10× faster.',
    tech: ['FastAPI', 'Python', 'GPT-4o', 'Supabase', 'Docker', 'Vercel'],
    link: 'https://github.com/InfoNaveen/Startup-Surakshate',
  },
  {
    icon: '🎓', title: 'Mentora',
    problem: 'Teaching quality is evaluated manually, subjectively, and at zero scale.',
    solution: 'Multimodal AI evaluating content across text, audio & video — reducing review time by 90%.',
    tech: ['Next.js', 'Python', 'Whisper', 'OpenCV', 'RAG', 'AWS Bedrock'],
    link: 'https://github.com/InfoNaveen/Mentora_AWS_ImpactX',
  },
  {
    icon: '🔮', title: 'SynthVerse',
    problem: 'When metaverse infrastructure is attacked, digital twin tampering goes undetected.',
    solution: 'Decentralized forensics — Merkle-anchored state, AI forensic diffs, on-chain proof.',
    tech: ['Next.js', 'Solidity', 'Polygon', 'Gemini AI', 'IPFS', 'Hardhat'],
    link: 'https://github.com/InfoNaveen/SynthVerse',
  },
  {
    icon: '📊', title: 'Risk Graph',
    problem: 'Financial AI systems are deployed with zero defense against adversarial attacks.',
    solution: 'AI risk intelligence with built-in adversarial defense — PromptGuard + model integrity.',
    tech: ['Next.js', 'TypeScript', 'GPT-4o', 'HMM', 'Isolation Forest', 'D3.js'],
    link: 'https://github.com/InfoNaveen/RISK-GRAPH',
  },
]

const RECOGNITION = [
  { icon: '🏆', title: 'AWS ImpactX Finalist', desc: 'IIT Bombay Techfest · 2025' },
  { icon: '🏆', title: 'DevHack 7.0 Finalist', desc: 'IIT Dharwad · Top 5 / 100+ teams' },
  { icon: '🌐', title: 'Google BuildWithIndia', desc: 'Top 5,000 / 25,000 teams' },
  { icon: '🔐', title: 'CTF Rank 18/74', desc: 'The Matrix Within · Intruverse' },
  { icon: '🥈', title: 'NexCell Mirai Finalist', desc: 'Top 15 / 150+ teams · Bengaluru' },
  { icon: '🥈', title: 'System Design Top 5', desc: 'Kalpavikas 1.0 · RV University' },
  { icon: '📡', title: '10+ Hackathon Finals', desc: 'AWS · Google · IIT Circuit · National' },
  { icon: '🔮', title: 'SynthVerse Hackathon', desc: 'Top 10 · Blockchain Security Track' },
]

const SHOWCASES = [
  { emoji: '🔐', title: 'DevSentinel AI', impact: 'Autonomous security pipeline — red-teams AI code before deployment', bg: 'linear-gradient(135deg, rgba(115,191,196,0.12) 0%, rgba(141,160,206,0.08) 100%)' },
  { emoji: '🛡', title: 'Startup Surakshate', impact: 'AI scam detection engine — reduces security triage time by 10×', bg: 'linear-gradient(135deg, rgba(255,129,10,0.08) 0%, rgba(141,160,206,0.08) 100%)' },
  { emoji: '📊', title: 'Risk Graph 3.0', impact: 'Adversarially-defended financial AI — every prediction is tamper-proofed', bg: 'linear-gradient(135deg, rgba(141,160,206,0.12) 0%, rgba(115,191,196,0.08) 100%)' },
]

const WHY_ME = [
  { icon: '⚡', title: 'AI + Security Hybrid', desc: 'I don\'t just build AI — I build AI that defends itself. Security is architecture, not an afterthought.' },
  { icon: '🚀', title: 'Fast MVP Builder', desc: 'Ship in days, not months. 10+ national hackathon finals — idea to working prototype in under 24 hours.' },
  { icon: '🎯', title: 'Real Problems Only', desc: 'Every project starts with a real-world pain point — scams, vulnerabilities, undefended AI. No theory, only impact.' },
]

/* ═══════════════════════════════════════════
   APP
   ═══════════════════════════════════════════ */

function App() {
  const [navScrolled, setNavScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    /* ─── Nav scroll state ─── */
    const onScroll = () => setNavScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)

    /* ─── Hero exit animation ─── */
    gsap.to('.hero-content', {
      opacity: 0,
      y: -80,
      scale: 0.96,
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: '60% top',
        scrub: 1.5,
      },
    })

    gsap.to('.scroll-indicator', {
      opacity: 0,
      scrollTrigger: {
        trigger: '.hero-section',
        start: '10% top',
        end: '30% top',
        scrub: 1,
      },
    })

    /* ─── Floating panel entrance animations ─── */
    document.querySelectorAll('.floating-panel').forEach((panel) => {
      gsap.fromTo(panel,
        { opacity: 0, y: 100, scale: 0.96 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: panel,
            start: 'top 88%',
            end: 'top 35%',
            scrub: 1.5,
          },
        }
      )
    })

    /* ─── Stagger project cards ─── */
    const projCards = document.querySelectorAll('.project-card')
    if (projCards.length) {
      gsap.fromTo(projCards,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.projects-grid', start: 'top 80%' },
        }
      )
    }

    /* ─── Stagger recognition cards ─── */
    const recCards = document.querySelectorAll('.recognition-card')
    if (recCards.length) {
      gsap.fromTo(recCards,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.recognition-grid', start: 'top 80%' },
        }
      )
    }

    /* ─── Showcase cards ─── */
    const showCards = document.querySelectorAll('.showcase-card')
    if (showCards.length) {
      gsap.fromTo(showCards,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.showcase-grid', start: 'top 80%' },
        }
      )
    }

    /* ─── Why Me cards ─── */
    const whyCards = document.querySelectorAll('.why-card')
    if (whyCards.length) {
      gsap.fromTo(whyCards,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.why-grid', start: 'top 80%' },
        }
      )
    }

    /* ─── Personal quote ─── */
    gsap.fromTo('.personal-quote',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.personal-section', start: 'top 75%' },
      }
    )

    /* ─── CTA ─── */
    gsap.fromTo('.cta-content',
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-section', start: 'top 75%' },
      }
    )

    return () => {
      window.removeEventListener('scroll', onScroll)
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      {/* ─── 3D Canvas ─── */}
      <div className="canvas-container">
        <Scene3D />
      </div>

      {/* ─── Film Grain ─── */}
      <div className="grain-overlay" />

      {/* ─── Navigation ─── */}
      <nav className={`nav ${navScrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#" className="nav-logo">naveen<span>.patil</span></a>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
            <li><a href="#recognition" onClick={closeMenu}>Recognition</a></li>
            <li><a href="#showcase" onClick={closeMenu}>Showcase</a></li>
            <li><a href="#why-me" onClick={closeMenu}>Why Me</a></li>
            <li><a href="#connect" className="nav-cta-btn" onClick={closeMenu}>Connect</a></li>
          </ul>
          <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ─── Scroll Content ─── */}
      <div className="scroll-content">

        {/* ═══ HERO ═══ */}
        <section className="hero-section" id="hero">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Currently Building
            </div>
            <h1>
              Building AI Systems That Make{' '}
              <span className="gradient-text">AI Unbreakable</span>
            </h1>
            <p className="hero-subtitle">
              Founder @ DevSentinel AI · AI Cybersecurity Builder · Hackathon Finalist at IIT Bombay & Google BuildWithIndia
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                View Projects
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/naveen-patil-builder" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Connect
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            </div>
          </div>
          <div className="scroll-indicator">
            <div className="scroll-indicator-line" />
            Scroll
          </div>
        </section>

        {/* ═══ WHAT I BUILD ═══ */}
        <section className="immersive-section" id="projects">
          <div className="floating-panel">
            <div className="panel-inner">
              <p className="section-label">What I Build</p>
              <h2 className="section-title">Shipping security from day one.</h2>
              <p className="section-desc">
                Every project solves a real-world problem at the intersection of AI and cybersecurity.
              </p>
              <div className="projects-grid">
                {PROJECTS.map((p) => (
                  <a key={p.title} href={p.link} target="_blank" rel="noopener noreferrer" className="project-card">
                    <div className="project-icon">{p.icon}</div>
                    <h3>{p.title}</h3>
                    <p className="project-problem">⚡ {p.problem}</p>
                    <p className="project-solution">→ {p.solution}</p>
                    <div className="tech-tags">
                      {p.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ RECOGNITION ═══ */}
        <section className="immersive-section" id="recognition">
          <div className="floating-panel">
            <div className="panel-inner">
              <p className="section-label">Recognition</p>
              <h2 className="section-title">Recognized At</h2>
              <p className="section-desc">
                Competed and placed at national-level hackathons across India's top institutions.
              </p>
              <div className="recognition-grid">
                {RECOGNITION.map((a) => (
                  <div key={a.title} className="recognition-card">
                    <div className="recognition-icon">{a.icon}</div>
                    <h4>{a.title}</h4>
                    <p>{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ SHOWCASE ═══ */}
        <section className="immersive-section" id="showcase">
          <div className="floating-panel">
            <div className="panel-inner">
              <p className="section-label">Showcase</p>
              <h2 className="section-title">Built to ship. Built to scale.</h2>
              <p className="section-desc">Production-grade systems, not weekend projects.</p>
              <div className="showcase-grid">
                {SHOWCASES.map((s) => (
                  <div key={s.title} className="showcase-card">
                    <div className="showcase-visual" style={{ background: s.bg }}>
                      <span style={{ fontSize: 56, position: 'relative', zIndex: 1 }}>{s.emoji}</span>
                    </div>
                    <div className="showcase-info">
                      <h3>{s.title}</h3>
                      <p><span>→</span> {s.impact}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ WHY ME ═══ */}
        <section className="immersive-section" id="why-me">
          <div className="floating-panel">
            <div className="panel-inner" style={{ textAlign: 'center' }}>
              <p className="section-label" style={{ justifyContent: 'center' }}>Differentiation</p>
              <h2 className="section-title" style={{ margin: '0 auto 14px' }}>Why Me</h2>
              <div className="why-grid">
                {WHY_ME.map((w) => (
                  <div key={w.title} className="why-card">
                    <div className="why-icon">{w.icon}</div>
                    <h4>{w.title}</h4>
                    <p>{w.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ PERSONAL LINE ═══ */}
        <section className="personal-section">
          <blockquote className="personal-quote">
            "I build things fast and break them faster."
          </blockquote>
        </section>

        {/* ═══ FINAL CTA ═══ */}
        <section className="cta-section" id="connect">
          <div className="cta-content">
            <h2>
              Let's build something{' '}
              <span className="gradient-text">secure.</span>
            </h2>
            <p className="cta-subtitle">
              Open to collaborations, advisor roles, and interesting problems in AI security.
            </p>
            <div className="cta-buttons">
              <a href="mailto:naveen.a.patil7@gmail.com" className="cta-btn primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                Email Me
              </a>
              <a href="https://www.linkedin.com/in/naveen-patil-builder" target="_blank" rel="noopener noreferrer" className="cta-btn">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
              <a href="https://github.com/InfoNaveen" target="_blank" rel="noopener noreferrer" className="cta-btn">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                GitHub
              </a>
            </div>
          </div>
        </section>


      </div>
    </>
  )
}

export default App
