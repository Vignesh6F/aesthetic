import ScrollRevealImage from './ScrollRevealImage'
import ScrollRevealText from './ScrollRevealText'

const Clock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v4l3 2" />
  </svg>
)

const Spark = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z" />
  </svg>
)

const treatments = [
  {
    tag: 'Skin',
    title: 'HydraGlow Facial',
    description: 'Deep cleansing, exfoliation, and hydration for instantly radiant, plump skin.',
    duration: '60 min',
    result: 'Instant glow',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=700&q=80',
    alt: 'Facial skincare treatment',
  },
  {
    tag: 'Laser',
    title: 'Laser Hair Removal',
    description: 'Smooth, hair-free skin with safe, precise laser technology for all skin types.',
    duration: '30–45 min',
    result: 'Long-lasting',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=700&q=80',
    alt: 'Laser treatment session',
  },
  {
    tag: 'Hair',
    title: 'PRP Hair Restoration',
    description: 'Stimulate natural hair growth using your body’s own healing platelets.',
    duration: '45 min',
    result: 'Natural regrowth',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80',
    alt: 'Hair care consultation',
  },
  {
    tag: 'Skin',
    title: 'Laser Skin Rejuvenation',
    description: 'Reduce pigmentation, fine lines, and uneven texture for a clearer complexion.',
    duration: '40 min',
    result: 'Visible clarity',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=700&q=80',
    alt: 'Skin rejuvenation care',
  },
]

export default function Treatments() {
  return (
    <section className="treatments" id="treatments">
      <div className="container">
        <ScrollRevealText className="treatments-head">
          <span className="section-label">Popular treatments</span>
          <h2 className="section-heading">
            Loved by our <span className="italic">clients.</span>
          </h2>
          <p className="section-intro">
            A few of our most requested treatments — each performed with care, precision, and
            your comfort in mind.
          </p>
        </ScrollRevealText>

        <div className="treatment-grid">
          {treatments.map((t) => (
            <article className="treatment-card" key={t.title}>
              <ScrollRevealImage className="treatment-img">
                <img src={t.image} alt={t.alt} loading="lazy" />
              </ScrollRevealImage>
              <ScrollRevealText className="treatment-body">
                <span className="tag">{t.tag}</span>
                <h3>{t.title}</h3>
                <p>{t.description}</p>
                <div className="treatment-meta">
                  <span><Clock /> {t.duration}</span>
                  <span><Spark /> {t.result}</span>
                </div>
              </ScrollRevealText>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
