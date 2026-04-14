const points = [
  {
    icon: '⚡',
    title: 'AI + Cybersecurity Hybrid',
    desc: 'I don\'t just build AI — I build AI that defends itself. Security is an architectural constraint, not a feature you bolt on later.',
  },
  {
    icon: '🚀',
    title: 'Fast MVP Builder',
    desc: 'Ship in days, not months. 7+ national hackathon finals — from idea to working prototype in under 24 hours.',
  },
  {
    icon: '🎯',
    title: 'Real Problems Only',
    desc: 'Every project starts with a real-world pain point — scams, vulnerabilities, undefended AI systems. No theory, only impact.',
  },
]

export default function WhyMe() {
  return (
    <section className="section" id="why-me">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center' }}>
          <p className="section-label">Differentiation</p>
          <h2 className="section-title">Why Me</h2>
        </div>

        <div className="why-grid">
          {points.map((p) => (
            <div key={p.title} className="why-card">
              <div className="why-icon">{p.icon}</div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
