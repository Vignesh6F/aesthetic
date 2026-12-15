import { scrollToSection } from '../scrollToSection'

const cards = [
  {
    title: 'Skin Care',
    copy: 'Explore skin treatments',
    image: '/images/treatments/hydrafacial.webp',
    target: 'treatments',
  },
  {
    title: 'Hair Care',
    copy: 'Restore your confidence',
    image: '/images/treatments/prp-hair-treatment.webp',
    target: 'treatments',
  },
  {
    title: 'Our Clinic',
    copy: 'Meet our approach',
    image: '/images/treatments/skin-rejuvenation.webp',
    target: 'about',
  },
  {
    title: 'Consult',
    copy: 'Book your visit',
    image: '/images/hero/hero-clinic.webp',
    target: 'booking',
  },
]

export default function Hero() {
  return (
    <div className="hero-scroll-track">
      <section className="hero hero-editorial" id="home">
        <img
          className="hero-editorial-image"
          src="/images/hero/hero-banner.png"
          alt="A calming skincare ritual"
        />
        <div className="hero-editorial-wash" />

        <div className="hero-editorial-copy">
          <h1>Where skin health<br />meets natural beauty</h1>
          <p>Personalised dermatology and aesthetic care,<br />thoughtfully designed around you.</p>
          <button
            type="button"
            className="hero-editorial-cta"
            onClick={() => scrollToSection('treatments')}
          >
            Explore Treatments
          </button>
        </div>

        <div className="hero-editorial-cards" aria-label="Explore clinic services">
          {cards.map((card) => (
            <button
              type="button"
              className="hero-editorial-card"
              key={card.title}
              onClick={() => scrollToSection(card.target)}
            >
              <img src={card.image} alt="" />
              <span className="hero-card-content">
                <strong>{card.title}</strong>
                <small>{card.copy}</small>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
