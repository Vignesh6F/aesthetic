import ScrollRevealText from './ScrollRevealText'
import { scrollToSection } from '../scrollToSection'

const Phone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.1 10a16 16 0 0 0 5.9 5.9l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z" />
  </svg>
)
const Mail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)
const Pin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <ScrollRevealText className="footer-brand">
            <div className="brand">
              <span className="brand-main">Thee Derma</span>
              <span className="brand-mark">✦</span>
              <small>Ran</small>
            </div>
            <p>
              A calm, modern aesthetic clinic dedicated to skin, hair, and laser treatments
              that celebrate your natural beauty.
            </p>
          </ScrollRevealText>

          <ScrollRevealText>
            <h4>Quick links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#treatments">Treatments</a></li>
              <li><a href="#booking" onClick={(e) => { e.preventDefault(); scrollToSection('booking') }}>Book a consultation</a></li>
            </ul>
          </ScrollRevealText>

          <ScrollRevealText>
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Skin care</a></li>
              <li><a href="#services">Hair care</a></li>
              <li><a href="#services">Laser hair removal</a></li>
              <li><a href="#services">Laser skin treatment</a></li>
              <li><a href="#treatments">Anti-ageing</a></li>
            </ul>
          </ScrollRevealText>

          <ScrollRevealText>
            <h4>Contact</h4>
            <ul className="footer-contact">
              <li><Pin /><span>Bypass Road, Madurai 3</span></li>
              <li><Phone /><a href="tel:+918939333233">+91 89393 33233</a></li>
              <li><Mail /><a href="mailto:hello@theedermaran.com">hello@theedermaran.com</a></li>
            </ul>
          </ScrollRevealText>
        </div>

        <ScrollRevealText className="footer-bottom">
          <p>© {new Date().getFullYear()} Thee Derma Ran. All rights reserved.</p>
          <p>Crafted with care for your confidence.</p>
        </ScrollRevealText>
      </div>
    </footer>
  )
}
