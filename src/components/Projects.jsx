const projects = [
  {
    icon: '🔐',
    title: 'DevSentinel AI',
    problem: 'AI-generated code ships with critical vulnerabilities that manual review can\'t catch at scale.',
    solution: 'Multi-agent LLM pipeline that red-teams, audits, and auto-patches code before deployment.',
    tech: ['Next.js', 'TypeScript', 'Gemini 1.5 Pro', 'Snyk API', 'Supabase', 'Azure'],
    link: 'https://github.com/InfoNaveen/DEVSENTINEL-AI'
  },
  {
    icon: '🛡',
    title: 'Startup Surakshate',
    problem: 'Startups ship fast but can\'t afford enterprise security audits — leaving critical gaps.',
    solution: 'AI cybersecurity engine that scans apps and websites, delivers severity-based fix plans 10× faster.',
    tech: ['FastAPI', 'Python', 'GPT-4o', 'Supabase', 'Docker', 'Vercel'],
    link: 'https://github.com/InfoNaveen/Startup-Surakshate'
  },
  {
    icon: '🎓',
    title: 'Mentora',
    problem: 'Teaching quality is evaluated manually, subjectively, and at zero scale.',
    solution: 'Multimodal AI system evaluating content across text, audio and video — reducing review time by 90%.',
    tech: ['Next.js', 'Python', 'Whisper', 'OpenCV', 'RAG', 'AWS'],
    link: 'https://github.com/InfoNaveen/Mentora_AWS_ImpactX'
  },
  {
    icon: '🔮',
    title: 'SynthVerse',
    problem: 'When metaverse infrastructure is attacked, digital twin tampering goes undetected.',
    solution: 'Decentralized forensics platform — Merkle-anchored state, AI forensic diffs, on-chain proof.',
    tech: ['Next.js', 'Solidity', 'Polygon', 'Gemini AI', 'IPFS', 'Hardhat'],
    link: 'https://github.com/InfoNaveen/SynthVerse'
  },
  {
    icon: '📊',
    title: 'Risk Graph',
    problem: 'Financial AI systems are deployed without any defense against adversarial attacks.',
    solution: 'AI-powered risk intelligence with built-in adversarial defense layer — PromptGuard + model integrity.',
    tech: ['Next.js', 'TypeScript', 'GPT-4o', 'HMM', 'Isolation Forest', 'D3.js'],
    link: 'https://github.com/InfoNaveen/RISK-GRAPH'
  },
]

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="reveal">
          <p className="section-label">What I Build</p>
          <h2 className="section-title">Shipping security from day one.</h2>
          <p className="section-desc">
            Every project solves a real-world problem at the intersection of AI and cybersecurity — built fast, built to last.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="project-card-icon">{project.icon}</div>
              <h3>{project.title}</h3>
              <p className="project-card-problem">⚡ {project.problem}</p>
              <p className="project-card-solution">→ {project.solution}</p>
              <div className="project-card-tech">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
