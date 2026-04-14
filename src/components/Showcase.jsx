const showcases = [
  {
    emoji: '🔐',
    title: 'DevSentinel AI',
    impact: 'Autonomous security pipeline — red-teams AI-generated code before deployment',
    gradient: 'linear-gradient(135deg, rgba(115,191,196,0.15) 0%, rgba(141,160,206,0.1) 100%)',
  },
  {
    emoji: '🛡',
    title: 'Startup Surakshate',
    impact: 'AI scam detection engine — reduces security triage time by 10×',
    gradient: 'linear-gradient(135deg, rgba(255,129,10,0.1) 0%, rgba(141,160,206,0.1) 100%)',
  },
  {
    emoji: '📊',
    title: 'Risk Graph 3.0',
    impact: 'Adversarially-defended financial AI — every prediction is tamper-proofed',
    gradient: 'linear-gradient(135deg, rgba(141,160,206,0.15) 0%, rgba(115,191,196,0.1) 100%)',
  },
]

export default function Showcase() {
  return (
    <section className="section" id="showcase">
      <div className="container">
        <div className="reveal">
          <p className="section-label">Showcase</p>
          <h2 className="section-title">Built to ship. Built to scale.</h2>
          <p className="section-desc">
            Production-grade systems, not weekend projects.
          </p>
        </div>

        <div className="showcase-grid">
          {showcases.map((s) => (
            <div key={s.title} className="showcase-card reveal">
              <div className="showcase-visual" style={{ background: s.gradient }}>
                <span style={{ fontSize: '64px', position: 'relative', zIndex: 1 }}>{s.emoji}</span>
              </div>
              <div className="showcase-caption">
                <h3>{s.title}</h3>
                <p><span>→</span> {s.impact}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
