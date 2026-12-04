import ScrollRevealImage from './ScrollRevealImage'
import ScrollRevealText from './ScrollRevealText'
import { scrollToSection } from '../scrollToSection'

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 13 4 4L19 7" />
  </svg>
)

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <div className="about-image">
          <ScrollRevealImage className="about-image-main">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80"
              alt="Serene aesthetic clinic interior"
              loading="lazy"
            />
          </ScrollRevealImage>
          <div className="about-badge">
            <div className="badge-number">12<span style={{ fontSize: '0.65em' }}>+</span></div>
            <div className="badge-label">Years of<br />care</div>
          </div>
        </div>

        <ScrollRevealText className="about-content">
          <span className="section-label">About Thee Derma Ran</span>
          <h2 className="section-heading">
            Where science meets <span className="italic">self-care.</span>
          </h2>
          <p>
            Thee Derma Ran was founded with a simple belief: aesthetic care should be
            safe, honest, and deeply personal. We combine medical expertise with a warm,
            welcoming environment so you feel at ease from the moment you walk in.
          </p>
          <p>
            Our specialists take the time to listen, understand your concerns, and craft
            treatments that enhance your natural beauty — never mask it.
          </p>

          <div className="about-points">
            <div className="about-point">
              <div className="about-point-icon"><Check /></div>
              <div>
                <strong>Qualified specialists</strong>
                <span>Certified dermatologists and aesthetic practitioners you can trust.</span>
              </div>
            </div>
            <div className="about-point">
              <div className="about-point-icon"><Check /></div>
              <div>
                <strong>Advanced technology</strong>
                <span>FDA-approved equipment and evidence-based treatment protocols.</span>
              </div>
            </div>
            <div className="about-point">
              <div className="about-point-icon"><Check /></div>
              <div>
                <strong>Personalized care</strong>
                <span>Every treatment plan is tailored to your unique skin and goals.</span>
              </div>
            </div>
          </div>

          <a href="#booking" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('booking') }}>Get to know us</a>

          <p className="signature">
            Dr. Ananya Sharma
            <span>Founder &amp; Lead Aesthetic Physician</span>
          </p>
        </ScrollRevealText>
      </div>
    </section>
  )
}
