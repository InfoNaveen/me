const achievements = [
  {
    icon: '🏆',
    title: 'AWS ImpactX Finalist',
    desc: 'IIT Bombay Techfest · 2025',
  },
  {
    icon: '🏆',
    title: 'DevHack 7.0 Finalist',
    desc: 'IIT Dharwad · Top 5 / 100+ teams',
  },
  {
    icon: '🌐',
    title: 'Google BuildWithIndia',
    desc: 'Top 5,000 / 25,000 teams',
  },
  {
    icon: '🔐',
    title: 'CTF Rank 18/74',
    desc: 'The Matrix Within · Intruverse',
  },
  {
    icon: '🥈',
    title: 'NexCell Mirai Finalist',
    desc: 'Top 15 / 150+ teams · Bengaluru',
  },
  {
    icon: '🥈',
    title: 'System Design Top 5',
    desc: 'Kalpavikas 1.0 · RV University',
  },
  {
    icon: '📡',
    title: '7+ National Hackathon Finals',
    desc: 'AWS · Google · IIT Circuit',
  },
  {
    icon: '🔮',
    title: 'SynthVerse Hackathon',
    desc: 'Top 10 · Blockchain Security Track',
  },
]

export default function Recognition() {
  return (
    <section className="section" id="recognition">
      <div className="container">
        <div className="reveal">
          <p className="section-label">Recognition</p>
          <h2 className="section-title">Recognized At</h2>
          <p className="section-desc">
            Competed and placed at national-level hackathons across India's top institutions.
          </p>
        </div>

        <div className="recognition-grid">
          {achievements.map((a) => (
            <div key={a.title} className="recognition-card">
              <div className="recognition-card-icon">{a.icon}</div>
              <h4>{a.title}</h4>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
