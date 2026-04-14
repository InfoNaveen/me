import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setMenuOpen(false)

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#" className="nav-logo">
          naveen<span>.patil</span>
        </a>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#projects" onClick={handleLinkClick}>Projects</a></li>
          <li><a href="#recognition" onClick={handleLinkClick}>Recognition</a></li>
          <li><a href="#showcase" onClick={handleLinkClick}>Showcase</a></li>
          <li><a href="#why-me" onClick={handleLinkClick}>Why Me</a></li>
          <li><a href="#connect" className="nav-cta" onClick={handleLinkClick}>Let's Connect</a></li>
        </ul>

        <button 
          className="nav-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
