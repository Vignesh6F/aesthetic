import ScrollRevealText from './ScrollRevealText'

const SkinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3c-3 3.5-6 7-6 11a6 6 0 0 0 12 0c0-4-3-7.5-6-11Z" />
    <path d="M9 14.5c0 1.5 1 2.5 2.5 2.5" />
  </svg>
)

const HairIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20c0-6 1-11 8-13 5-1.4 8 2.4 8 6 0 2.5-1.3 4.5-3 6" />
    <path d="M6 17c2-3 5-4 8-4" />
    <path d="M15 4l1-2M19 6l2-1M11 4l-1-2" />
  </svg>
)

const LaserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="8" width="10" height="8" rx="2" />
    <path d="M14 10l6-3M14 14l6 3" />
    <path d="M7 8V6M11 16v2" />
  </svg>
)

const services = [
  {
    number: '01',
    Icon: SkinIcon,
    title: 'Skin Care',
    description: 'Personalized treatments that restore clarity, hydration, and a healthy, even-toned glow from within.',
    items: ['Skin lightening & brightening', 'Medical facials & peels', 'Acne & scar management', 'Anti-ageing therapy'],
  },
  {
    number: '02',
    Icon: HairIcon,
    title: 'Hair Care',
    description: 'Targeted solutions for hair fall, thinning, and scalp health — designed for real, lasting results.',
    items: ['PRP & GFC hair restoration', 'Hair fall control therapy', 'Scalp rejuvenation', 'Hair growth treatments'],
  },
  {
    number: '03',
    Icon: LaserIcon,
    title: 'Laser Treatments',
    description: 'Cutting-edge laser technology for precise, effective results with minimal downtime.',
    items: ['Laser hair removal', 'Skin resurfacing', 'Pigmentation reduction', 'Laser toning'],
  },
]

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <ScrollRevealText className="services-head">
          <div>
            <span className="section-label">What we do</span>
            <h2 className="section-heading">
              Treatments made <span className="italic">for you.</span>
            </h2>
          </div>
          <p className="section-intro">
            Every face and every story is different. We begin with a thorough consultation and
            build a plan around your goals, your skin, and your lifestyle.
          </p>
        </ScrollRevealText>

        <div className="service-grid">
          {services.map(({ number, Icon, title, description, items }) => (
            <article className="service-card" key={title}>
              <ScrollRevealText>
                <span className="service-number">{number}</span>
                <div className="service-icon"><Icon /></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="service-list">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </ScrollRevealText>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
