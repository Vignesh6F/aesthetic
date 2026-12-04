import { useState } from 'react'
import ScrollRevealText from './ScrollRevealText'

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

const Clock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v4l3 2" />
  </svg>
)

export default function Booking() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    // Frontend-only demo: show a success state. Connect to your backend or
    // a form service (e.g. Formspree, WhatsApp, email API) to receive enquiries.
    setSubmitted(true)
    setForm({ name: '', phone: '', email: '', service: '', message: '' })
  }

  return (
    <section className="booking" id="booking">
      <div className="container">
        <div className="booking-panel">
          <ScrollRevealText className="booking-copy">
            <span className="section-label">Book a consultation</span>
            <h2>Begin your <em>glow</em> journey.</h2>
            <p>
              Tell us what you’re looking for and our team will get in touch to schedule a
              personal consultation — no pressure, just honest advice.
            </p>

            <div className="booking-contact-list">
              <div className="booking-contact-item">
                <Phone />
                <div>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </div>
              </div>
              <div className="booking-contact-item">
                <Mail />
                <div>
                  <a href="mailto:hello@theedermaran.com">hello@theedermaran.com</a>
                </div>
              </div>
              <div className="booking-contact-item">
                <Pin />
                <div>Bypass Road, Madurai 3</div>
              </div>
              <div className="booking-contact-item">
                <Clock />
                <div>Mon – Sat: 10:00 AM – 7:00 PM<br />Sunday: By appointment</div>
              </div>
            </div>
          </ScrollRevealText>

          <ScrollRevealText className="booking-form-wrap">
            <h3>Request an appointment</h3>
            <p>We’ll confirm your booking within 24 hours.</p>

            {submitted && (
              <div className="form-success" role="status">
                Thank you! Your enquiry has been noted. We’ll contact you shortly to confirm your appointment.
              </div>
            )}

            <form onSubmit={onSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full name</label>
                  <input id="name" name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone number</label>
                  <input id="phone" name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="+91 ..." required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Treatment of interest</label>
                  <select id="service" name="service" value={form.service} onChange={onChange} required>
                    <option value="">Select a service</option>
                    <option value="skin">Skin care</option>
                    <option value="hair">Hair care</option>
                    <option value="laser-hair-removal">Laser hair removal</option>
                    <option value="laser-skin">Laser skin treatment</option>
                    <option value="other">Other / Not sure</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message (optional)</label>
                <textarea id="message" name="message" value={form.message} onChange={onChange} placeholder="Tell us about your concern or preferred time..." />
              </div>

              <button type="submit" className="btn form-submit">Request Appointment</button>
            </form>
          </ScrollRevealText>
        </div>
      </div>
    </section>
  )
}
