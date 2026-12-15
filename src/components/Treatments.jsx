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

const skinTreatments = [
  {
    tag: 'Skin',
    title: 'Skin PRP Treatments',
    description: 'Platelet-rich plasma therapy to rejuvenate skin, improve texture, and promote a natural, healthy glow.',
    duration: '45 min',
    result: 'Natural rejuvenation',
    image: '/images/treatments/skin-prp.webp',
    alt: 'Professional dermatologist performing PRP facial skin treatment',
  },
  {
    tag: 'Laser',
    title: 'Q-Switch Treatment',
    description: 'Advanced Q-Switch laser technology to target pigmentation, sun spots, and uneven skin tone with precision.',
    duration: '30–40 min',
    result: 'Clearer tone',
    image: '/images/treatments/q-switch.webp',
    alt: 'Q-Switch laser pigmentation treatment in dermatology clinic',
  },
  {
    tag: 'Skin',
    title: 'Skin Lightening Treatment',
    description: 'Targeted brightening therapies to reduce pigmentation and reveal a clearer, more even-toned complexion.',
    duration: '45–60 min',
    result: 'Brighter tone',
    image: '/images/treatments/skin-lightening.webp',
    alt: 'Dermatologist performing professional skin brightening treatment at The Derma Ran clinic',
  },
  {
    tag: 'Laser',
    title: 'Laser Hair Removal',
    description: 'Smooth, hair-free skin with safe, precise laser technology suitable for all skin types.',
    duration: '30–45 min',
    result: 'Long-lasting smoothness',
    image: '/images/treatments/laser-hair-removal.webp',
    alt: 'Professional laser hair removal procedure with medical laser handpiece at aesthetic clinic',
  },
  {
    tag: 'Skin',
    title: 'Exosome GFC Skin Treatment',
    description: 'Advanced regenerative skin therapy using growth factor concentrate to repair, hydrate, and revitalize skin.',
    duration: '45–60 min',
    result: 'Revitalized skin',
    image: '/images/treatments/exosome-gfc-skin.webp',
    alt: 'Professional exosome GFC skin treatment procedure in aesthetic clinic',
  },
  {
    tag: 'Facial',
    title: 'HydraFacial Treatment',
    description: 'A deep-cleansing, hydrating facial that exfoliates, extracts impurities, and nourishes for instant radiance.',
    duration: '60 min',
    result: 'Instant glow',
    image: '/images/treatments/hydrafacial.webp',
    alt: 'Professional HydraFacial treatment in premium dermatology clinic',
  },
  {
    tag: 'Aesthetic',
    title: 'Botox Treatment',
    description: 'Expert-administered Botox to soften fine lines and wrinkles while preserving a natural, refreshed look.',
    duration: '20–30 min',
    result: 'Smoother appearance',
    image: '/images/treatments/botox-treatment.webp',
    alt: 'Qualified medical professional performing Botox injection treatment',
  },
  {
    tag: 'Peel',
    title: 'Cosmelan Peel Treatment',
    description: 'A professional depigmentation peel that reduces melasma and dark spots for a clearer, more uniform complexion.',
    duration: '45–60 min',
    result: 'Reduced pigmentation',
    image: '/images/treatments/cosmelan-peel.webp',
    alt: 'Professional Cosmelan depigmentation peel treatment at skin clinic',
  },
  {
    tag: 'Skin',
    title: 'Microdermabrasion',
    description: 'Gentle exfoliation that removes dead skin cells, refines texture, and reveals smoother, brighter skin.',
    duration: '30–45 min',
    result: 'Refined texture',
    image: '/images/treatments/microdermabrasion.webp',
    alt: 'Professional microdermabrasion skin treatment procedure',
  },
  {
    tag: 'Aesthetic',
    title: 'Fillers Treatment',
    description: 'Dermal fillers expertly placed to restore volume, enhance contours, and create a balanced, natural look.',
    duration: '30–45 min',
    result: 'Restored volume',
    image: '/images/treatments/fillers-treatment.webp',
    alt: 'Qualified medical professional performing facial filler procedure',
  },
  {
    tag: 'Skin',
    title: 'Mesotherapy',
    description: 'Micro-injections of vitamins and active ingredients to nourish skin, improve hydration, and boost radiance.',
    duration: '30–45 min',
    result: 'Deep nourishment',
    image: '/images/treatments/mesotherapy.webp',
    alt: 'Professional mesotherapy skin treatment in aesthetic clinic',
  },
  {
    tag: 'Skin',
    title: 'Advanced Skin Rejuvenation',
    description: 'Aesthetic skin treatments that improve texture, reduce dullness, and restore a healthy, youthful glow.',
    duration: '40 min',
    result: 'Visible clarity',
    image: '/images/treatments/skin-rejuvenation.webp',
    alt: 'Professional facial laser skin rejuvenation treatment at dermatology clinic',
  },
]

const hairTreatments = [
  {
    tag: 'Hair',
    title: 'PRP Hair Treatment',
    description: 'Platelet-rich plasma therapy that stimulates hair follicles and supports natural regrowth for thinning hair.',
    duration: '45 min',
    result: 'Natural regrowth',
    image: '/images/treatments/prp-hair-treatment.webp',
    alt: 'Dermatologist performing PRP scalp hair treatment',
  },
  {
    tag: 'Hair',
    title: 'GFC Hair Treatment',
    description: 'Growth Factor Concentrate therapy to strengthen roots, reduce hair fall, and improve hair density.',
    duration: '45 min',
    result: 'Stronger hair',
    image: '/images/treatments/gfc-hair-treatment.webp',
    alt: 'Dermatologist performing GFC scalp hair restoration treatment',
  },
  {
    tag: 'Hair',
    title: 'Hair Restoration Treatments',
    description: 'Comprehensive hair restoration plans combining clinical therapies to address hair loss and promote healthy growth.',
    duration: 'Consultation-based',
    result: 'Personalised plan',
    image: '/images/treatments/hair-restoration.webp',
    alt: 'Professional hair restoration consultation and treatment in clinic',
  },
]

function TreatmentCard({ t }) {
  return (
    <article className="treatment-card" key={t.title}>
      <ScrollRevealImage className="treatment-img">
        <img src={t.image} alt={t.alt} loading="lazy" decoding="async" />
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
  )
}

export default function Treatments() {
  return (
    <section className="treatments" id="treatments">
      <div className="container">
        <ScrollRevealText className="treatments-head">
          <span className="section-label">Our treatments</span>
          <h2 className="section-heading">
            Comprehensive care, <span className="italic">beautifully delivered.</span>
          </h2>
          <p className="section-intro">
            Explore our full range of skin and hair treatments — each performed with medical
            expertise, premium technology, and your comfort in mind.
          </p>
        </ScrollRevealText>

        <div className="treatment-section-banner">
          <img
            src="/images/treatments/skin-prp.webp"
            alt="Dermatologist performing a professional skin treatment"
            loading="lazy"
            decoding="async"
          />
          <ScrollRevealText className="treatment-group-head">
            <span className="section-label">Skin treatments</span>
            <h3 className="treatment-group-title">Advanced solutions for healthy, radiant skin.</h3>
          </ScrollRevealText>
        </div>
        <div className="treatment-grid">
          {skinTreatments.map((t) => <TreatmentCard key={t.title} t={t} />)}
        </div>

        <div className="treatment-section-banner treatment-section-banner-spaced">
          <img
            src="/images/treatments/hair-banner.jpg"
            alt="Healthy, glossy hair"
            loading="lazy"
            decoding="async"
          />
          <ScrollRevealText className="treatment-group-head">
            <span className="section-label">Hair treatments</span>
            <h3 className="treatment-group-title">Restore strength, density, and confidence.</h3>
          </ScrollRevealText>
        </div>
        <div className="treatment-grid">
          {hairTreatments.map((t) => <TreatmentCard key={t.title} t={t} />)}
        </div>
      </div>
    </section>
  )
}
