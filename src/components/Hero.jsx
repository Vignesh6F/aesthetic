import { useCallback, useEffect, useRef, useState } from 'react'
import { scrollToSection } from '../scrollToSection'

const slides = [
  {
    key: 'hair',
    word: 'Hair',
    label: '01 — Hair restoration',
    title: 'Fuller hair. Renewed confidence.',
    description: 'PRP therapy, scalp treatments and personalised hair plans using your body’s own healing power.',
    color: '#B4D58A',
    accent: '#6F8B50',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1100&q=85',
    floats: [
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=420&q=80',
      'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?auto=format&fit=crop&w=420&q=80',
    ],
    stat: '5,000+',
    statLabel: 'happy clients',
  },
  {
    key: 'skin',
    word: 'Skin',
    label: '02 — Skin treatments',
    title: 'Glow from the inside out.',
    description: 'Medical facials, peels and skin renewal plans that reveal a clearer, calmer, brighter you.',
    color: '#C2B0DC',
    accent: '#8A6FA8',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1100&q=85',
    floats: [
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=420&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=420&q=80',
    ],
    stat: '12+',
    statLabel: 'skin protocols',
  },
  {
    key: 'laser',
    word: 'Laser',
    label: '03 — Laser treatments',
    title: 'Precision care. Effortless results.',
    description: 'Advanced laser hair removal and skin resurfacing with minimal downtime and natural-looking results.',
    color: '#F2AFC0',
    accent: '#B76E84',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1100&q=85',
    floats: [
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=420&q=80',
      'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=420&q=80',
    ],
    stat: '4.9★',
    statLabel: 'average rating',
  },
]

const PARALLAX = {
  word: 0.22,
  copy: 0.12,
  visual: 0.15,
  floatA: 0.4,
  floatB: 0.55,
  stat: 0.3,
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const smoothstep = (t) => t * t * (3 - 2 * t)
const easeOutQuad = (t) => 1 - (1 - t) * (1 - t)

const COVER_TABLE = [
  [0, 0], [0.031, 0.006], [0.134, 0.012], [0.206, 0.023], [0.278, 0.047], [0.34, 0.07],
  [0.412, 0.105], [0.485, 0.158], [0.546, 0.246], [0.583, 0.55], [0.62, 0.825],
  [0.69, 0.9], [0.79, 0.94], [0.85, 0.956], [0.93, 0.975], [1, 1],
]

function cover(t) {
  if (t <= 0) return 0
  if (t >= 1) return 1
  for (let i = 0; i < COVER_TABLE.length - 1; i++) {
    const [t0, c0] = COVER_TABLE[i]
    const [t1, c1] = COVER_TABLE[i + 1]
    if (t >= t0 && t <= t1) {
      return c0 + (c1 - c0) * smoothstep((t - t0) / (t1 - t0))
    }
  }
  return 1
}

// Smaller value = less wheel/scroll distance needed per slide transition.
const SLIDE_SCROLL_VH = 0.55

const getTrackStep = () => window.innerHeight * SLIDE_SCROLL_VH

const getSlideIndexForScroll = (track, slideCount) => {
  const trackTop = track.getBoundingClientRect().top + window.scrollY
  const progress = Math.max(0, window.scrollY - trackTop)
  const step = getTrackStep()
  if (step <= 0) return 0
  return clamp(Math.round(progress / step), 0, slideCount - 1)
}

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [incoming, setIncoming] = useState(null)
  const [anim, setAnim] = useState(null)
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const rafRef = useRef(null)
  const animatingRef = useRef(false)
  const currentRef = useRef(0)
  const pointerRef = useRef(null)

  const reduceMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const clearAnim = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    animatingRef.current = false
    setAnim(null)
    setIncoming(null)
  }, [])

  const goToRef = useRef(null)

  const goTo = useCallback((target, forcedDir) => {
    const from = currentRef.current
    const next = (target + slides.length) % slides.length
    if (next === from || animatingRef.current) return

    const dir = forcedDir || (next > from ? 1 : -1)

    if (reduceMotion) {
      currentRef.current = next
      setCurrent(next)
      setIncoming(null)
      setAnim(null)
      return
    }

    animatingRef.current = true
    setIncoming(next)
    setAnim({ from, to: next, dir })

    const start = performance.now()
    const duration = 680

    const tick = (now) => {
      const t = clamp((now - start) / duration, 0, 1)
      const c = cover(t)
      const k = easeOutQuad(clamp((t - 0.5) / 0.42, 0, 1))
      setAnim({ from, to: next, dir, t, c, k })

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        currentRef.current = next
        setCurrent(next)
        animatingRef.current = false
        setAnim(null)
        setIncoming(null)
        rafRef.current = null

        // Wheel/trackpad scrolling can move past multiple slides while an animation runs.
        // Re-sync to the actual scroll position so the slider doesn't get stuck.
        const track = trackRef.current
        if (track) {
          const targetSlide = getSlideIndexForScroll(track, slides.length)
          if (targetSlide !== next) {
            const distance = Math.abs(targetSlide - next)
            requestAnimationFrame(() => {
              if (animatingRef.current || !trackRef.current) return
              if (distance > 1) {
                // Fast scroll skipped multiple slides: snap to avoid a long catch-up chain.
                currentRef.current = targetSlide
                setCurrent(targetSlide)
                setIncoming(null)
                setAnim(null)
              } else {
                goToRef.current?.(targetSlide, targetSlide > next ? 1 : -1)
              }
            })
          }
        }
      }
    }

    rafRef.current = requestAnimationFrame(tick)
  }, [reduceMotion])

  useEffect(() => {
    goToRef.current = goTo
  }, [goTo])

  const scrollToSlide = useCallback((target) => {
    const track = trackRef.current
    if (!track) return
    const top = track.getBoundingClientRect().top + window.scrollY
    const index = clamp(target, 0, slides.length - 1)
    window.scrollTo({ top: top + index * getTrackStep(), behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [reduceMotion])

  const goNext = useCallback(() => scrollToSlide(currentRef.current + 1), [scrollToSlide])
  const goPrev = useCallback(() => scrollToSlide(currentRef.current - 1), [scrollToSlide])

  useEffect(() => {
    currentRef.current = current
    document.documentElement.style.setProperty('--hero-nav-color', slides[current].color)
  }, [current])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const updateSlideFromScroll = () => {
      const next = getSlideIndexForScroll(track, slides.length)
      if (next !== currentRef.current && !animatingRef.current) goTo(next, next > currentRef.current ? 1 : -1)
    }
    updateSlideFromScroll()
    window.addEventListener('scroll', updateSlideFromScroll, { passive: true })
    window.addEventListener('resize', updateSlideFromScroll)
    return () => {
      window.removeEventListener('scroll', updateSlideFromScroll)
      window.removeEventListener('resize', updateSlideFromScroll)
    }
  }, [goTo])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goNext, goPrev])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const onDown = (e) => {
      if (e.button !== 0) return
      pointerRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
    }
    const onUp = (e) => {
      const p = pointerRef.current
      if (!p || e.pointerId !== p.id) return
      const dx = e.clientX - p.x
      const dy = e.clientY - p.y
      pointerRef.current = null
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goNext()
        else goPrev()
      }
    }
    const onCancel = () => { pointerRef.current = null }

    stage.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onCancel)
    return () => {
      stage.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel)
    }
  }, [goNext, goPrev])

  useEffect(() => () => clearAnim(), [clearAnim])

  const visibleIndices = incoming === null ? [current] : [anim?.from ?? current, incoming]

  const layerStyle = (layer, index) => {
    if (!anim) return { transform: 'translateX(0px)' }
    if (index === anim.to) {
      const inv = 1 - (anim.k ?? 0)
      const x = anim.dir * inv * (PARALLAX[layer] || 0.2) * 100
      return { transform: `translateX(${x}vw)` }
    }
    if (index === anim.from) {
      const c = anim.c ?? 0
      const x = -anim.dir * c * 0.14 * 100
      return { transform: `translateX(${x}vw)` }
    }
    return { transform: 'translateX(0px)' }
  }

  const slideStyle = (index) => {
    const s = slides[index]
    let clip = 'none'
    let drift = 0
    if (anim && index === anim.from) {
      const c = anim.c ?? 0
      clip = anim.dir > 0
        ? `inset(0 ${c * 100}% 0 0)`
        : `inset(0 0 0 ${c * 100}%)`
      drift = -anim.dir * c * 14
    }
    return {
      backgroundColor: s.color,
      clipPath: clip,
      ['--drift']: `${drift}vw`,
      zIndex: incoming !== null && index === anim?.to ? 1 : 2,
    }
  }

  return (
    <div className="hero-scroll-track" ref={trackRef}>
    <section className="hero hero-slider" id="home" ref={stageRef}>
      {visibleIndices.map((index) => {
        const slide = slides[index]
        const isActive = index === current
        return (
          <div
            className={`clinic-slide ${isActive ? 'active' : 'entering'}`}
            key={slide.key}
            style={slideStyle(index)}
            aria-hidden={!isActive}
          >
            <div className="clinic-layer clinic-word-layer" style={layerStyle('word', index)}>
              <span className="clinic-word" style={{ color: 'rgba(255,255,255,0.55)', WebkitTextStroke: '1.5px rgba(255,255,255,0.95)' }}>
                {slide.word}
              </span>
            </div>

            <div className="clinic-layer clinic-copy-layer" style={layerStyle('copy', index)}>
              <div className="clinic-copy-inner">
                <span className="clinic-eyebrow">{slide.label}</span>
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
                <div className="clinic-hero-actions">
                  <a href="#booking" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('booking') }}>Book a consultation</a>
                  <a href="#services" className="btn btn-ghost">Explore treatments</a>
                </div>
              </div>
            </div>

            <div className="clinic-layer clinic-visual-layer" style={layerStyle('visual', index)}>
              <div className="clinic-visual">
                <div className="clinic-arch">
                  <img src={slide.image} alt={`${slide.word} treatment at the clinic`} />
                </div>
                <div className="clinic-float clinic-float-a" style={layerStyle('floatA', index)}>
                  <img src={slide.floats[0]} alt="" />
                </div>
                <div className="clinic-float clinic-float-b" style={layerStyle('floatB', index)}>
                  <img src={slide.floats[1]} alt="" />
                </div>
                <div className="clinic-orbit clinic-orbit-a" />
                <div className="clinic-orbit clinic-orbit-b" />
              </div>
            </div>

            <div className="clinic-stat" style={layerStyle('stat', index)}>
              <span>{slide.stat}</span>
              <small>{slide.statLabel}</small>
            </div>
          </div>
        )
      })}

      <div className="clinic-controls" aria-label="Treatment category slider">
        <button
          className="clinic-arrow prev"
          type="button"
          aria-label="Previous treatment"
          onClick={(e) => { e.stopPropagation(); goPrev() }}
        >
          <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M24 14H4M12 6l-8 8 8 8" />
          </svg>
        </button>

        <div className="clinic-tabs" role="tablist" aria-label="Treatment categories">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-current={i === current ? 'true' : undefined}
              className={`clinic-tab ${i === current ? 'active' : ''}`}
              onClick={(e) => { e.stopPropagation(); scrollToSlide(i) }}
            >
              {s.word}
            </button>
          ))}
          <span
            className="clinic-underline"
            style={{
              width: `${100 / slides.length}%`,
              transform: `translateX(${current * 100}%)`,
            }}
          />
        </div>

        {/* <a href="#booking" className="clinic-shop" onClick={markInteraction}>Book now</a> */}

        <button
          className="clinic-arrow next"
          type="button"
          aria-label="Next treatment"
          onClick={(e) => { e.stopPropagation(); goNext() }}
        >
          <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 14h20M16 6l8 8-8 8" />
          </svg>
        </button>
      </div>
    </section>
    </div>
  )
}

