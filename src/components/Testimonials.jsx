import ScrollRevealText from './ScrollRevealText'

const testimonials = [
  {
    quote: 'The team at Thee Derma Ran made me feel so comfortable. My skin has never looked this clear and healthy — I finally feel confident without makeup.',
    name: 'Priya M.',
    service: 'Skin rejuvenation',
    initial: 'P',
    tone: 'alt1',
  },
  {
    quote: 'I was nervous about laser hair removal, but the process was smooth and the results are amazing. Professional, clean, and genuinely caring.',
    name: 'Sarah K.',
    service: 'Laser hair removal',
    initial: 'S',
    tone: 'alt2',
  },
  {
    quote: 'After months of hair fall, the PRP treatment here made a real difference. Dr. Ananya explained everything patiently. Highly recommend.',
    name: 'Rahul D.',
    service: 'PRP hair restoration',
    initial: 'R',
    tone: 'alt3',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials" id="reviews">
      <div className="container">
        <ScrollRevealText className="testimonials-head">
          <span className="section-label">Testimonials</span>
          <h2 className="section-heading">
            Real stories, <span className="italic">real glow.</span>
          </h2>
          <p className="section-intro">
            The kindest words come from the people who trust us with their care.
          </p>
        </ScrollRevealText>

        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <article className="testimonial-card" key={t.name}>
              <ScrollRevealText>
                <div className="testimonial-stars">★★★★★</div>
                <p className="testimonial-quote">“{t.quote}”</p>
                <div className="testimonial-author">
                  <div className={`avatar ${t.tone}`}>{t.initial}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.service}</span>
                  </div>
                </div>
              </ScrollRevealText>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
