/* ═══════════════════════════════════════════
   SINGLE SOURCE OF TRUTH — portfolio content
   All project facts verified against the
   repositories' READMEs / source (Dec 2026).
   ═══════════════════════════════════════════ */

export const LINKS = {
  github: 'https://github.com/InfoNaveen',
  linkedin: 'https://www.linkedin.com/in/naveen-patil-builder/',
  oasis: 'https://oasis.org.in',
  email: 'naveen.a.patil7@gmail.com',
}

export const PROJECTS = [
  {
    title: 'TrustTrace',
    tagline: 'AI agent security testing harness',
    description:
      'Evaluates whether a deterministic policy layer actually stops AI agent tool misuse. Runs injection fixtures against a scripted or local-model agent, enforces decisions at the tool boundary, and derives verdicts from recorded evidence — not model output.',
    tech: ['Next.js', 'TypeScript', 'Vitest', 'Ollama', 'qwen2.5:7b'],
    repo: 'https://github.com/InfoNaveen/TrustTrace',
    featured: true,
    accent: 'cyan',
  },
  {
    title: 'The Possessed Butler',
    tagline: 'Security architecture for tool-using AI agents',
    description:
      'An agent with zero autonomous execution authority. Every tool call passes a deterministic policy engine; high-impact operations need HMAC-signed capability tokens and explicit human approval. Built as a defence against indirect prompt injection.',
    tech: ['Next.js', 'TypeScript', 'Ollama', 'HMAC capabilities', 'Vitest'],
    repo: 'https://github.com/InfoNaveen/Possessed-Butler',
    featured: true,
    accent: 'violet',
  },
  {
    title: 'DevSentinel AI',
    tagline: 'Multi-agent application security platform',
    description:
      'A LangGraph pipeline that maps a repository, scans it with Semgrep, Bandit and pip-audit, triages findings by exploitability, generates patches, and reports through JSON, PDF and GitHub PRs.',
    tech: ['LangGraph', 'Semgrep', 'Bandit', 'pip-audit', 'Next.js', 'Supabase'],
    repo: 'https://github.com/InfoNaveen/DEVSENTINEL-AI',
    featured: true,
    accent: 'orange',
  },
  {
    title: 'FinSaathi',
    tagline: 'Financial document understanding, in plain language',
    description:
      'Uploads loan agreements, insurance policies and credit contracts, extracts and risk-scores every clause against RBI benchmarks, and explains the verdict in plain language across seven Indian languages.',
    tech: ['Next.js', 'TypeScript', 'Gemini 1.5 Flash', 'pdf-parse', 'Tailwind CSS'],
    repo: 'https://github.com/InfoNaveen/FinSaathi',
    demo: 'https://finsaathi-three.vercel.app',
    featured: false,
    accent: 'cyan',
  },
  {
    title: 'FinDoc Intelligence',
    tagline: 'Financial document forensics pipeline',
    description:
      'Ingests multi-page financial documents, extracts structured fields via OCR and AWS Bedrock, mathematically re-validates every number, guards against hallucination, and produces a structured audit-findings report.',
    tech: ['FastAPI', 'HyperAPI OCR', 'AWS Bedrock', 'SQLite', 'Streamlit'],
    repo: 'https://github.com/InfoNaveen/FinDoc_Intelligence',
    featured: false,
    accent: 'violet',
  },
  {
    title: 'VajraTwin',
    tagline: 'Digital twin for UAV engine health (demonstrator)',
    description:
      'Generates physics-coupled synthetic telemetry for a UAV aero-piston engine, computes expected behaviour with a physics surrogate, and turns residuals into fault detection, degradation tracking, RUL estimation and mission-reliability scoring. Fully local-first.',
    tech: ['Python', 'FastAPI', 'React', 'MongoDB', 'Docker'],
    repo: 'https://github.com/InfoNaveen/VajraTwin',
    featured: false,
    accent: 'orange',
  },
  {
    title: 'Mentora AI',
    tagline: 'Teaching intelligence and evaluation platform',
    description:
      'Evaluates teaching quality from lecture video or transcripts: four-dimension scoring, explainable AI coaching, emotion detection, and prioritised improvement recommendations on an AWS-based architecture.',
    tech: ['AWS Bedrock', 'Amazon S3', 'Transcribe', 'FastAPI', 'React'],
    repo: 'https://github.com/InfoNaveen/Mentora_AWS_ImpactX',
    featured: false,
    accent: 'cyan',
  },
]

export const SKILLS = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Three.js'] },
  { group: 'Backend', items: ['FastAPI', 'Node.js', 'REST APIs', 'PostgreSQL / Supabase'] },
  { group: 'AI / ML', items: ['Gemini', 'Claude / Bedrock', 'Ollama', 'RAG', 'Prompt engineering'] },
  { group: 'Agent Frameworks', items: ['LangGraph', 'Multi-agent orchestration', 'Tool-use APIs', 'Agent evaluation'] },
  { group: 'Security', items: ['Semgrep', 'Bandit', 'pip-audit', 'Prompt-injection defence', 'HMAC capability tokens'] },
  { group: 'Cloud / Tools', items: ['AWS (S3, Bedrock, Transcribe, Rekognition)', 'Vercel', 'Docker', 'Git', 'Vitest'] },
]

export const HACKATHONS = [
  { event: 'AWS ImpactX', detail: 'Mentora AI — teaching intelligence platform', project: 'Mentora AI' },
  { event: 'HyperBots HyperAPI Hackathon 2026', detail: 'FinDoc Intelligence — Financial Gauntlet track', project: 'FinDoc Intelligence' },
  { event: 'Smart India Hackathon 2026', detail: 'VajraTwin — PS26054, Robotics & Drones', project: 'VajraTwin' },
  { event: 'Techfest IIT Bombay — AutoDev', detail: 'DevSentinel AI — autonomous AppSec pipeline', project: 'DevSentinel AI' },
]
