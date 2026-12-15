import { useEffect, useState } from 'react'
import { scrollToSection } from '../scrollToSection'
import { createWhatsAppUrl } from '../whatsapp'
import { WhatsAppIcon } from './WhatsAppLink'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Reviews', href: '#reviews' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [heroActive, setHeroActive] = useState(true)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const heroTrack = document.querySelector('.hero-scroll-track')
      const bounds = heroTrack?.getBoundingClientRect()
      setHeroActive(Boolean(bounds && bounds.top <= 1 && bounds.bottom > window.innerHeight))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''} ${heroActive ? 'hero-active' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand adln-brand" aria-label="Thee Derma Ran Aesthetic Clinic home">
          <span className="brand-main">Thee Derma</span>
          <small>Ran Aesthetic Clinic</small>
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#booking" className="nav-cta" onClick={(e) => { e.preventDefault(); setOpen(false); scrollToSection('booking') }}>
            Book
          </a>
        </nav>

        <div className="adln-nav-actions" aria-label="Quick actions">
          <a
            href={createWhatsAppUrl('Hi, I would like to know more about your treatments.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Thee Derma Ran on WhatsApp"
          >
            <WhatsAppIcon />
          </a>
        </div>

        <button
          className="nav-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span style={open ? { transform: 'translateY(6.5px) rotate(45deg)' } : undefined} />
          <span style={open ? { opacity: 0 } : undefined} />
          <span style={open ? { transform: 'translateY(-6.5px) rotate(-45deg)' } : undefined} />
        </button>
      </div>
    </header>
  )
}
