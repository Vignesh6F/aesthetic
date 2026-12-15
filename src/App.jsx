import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Treatments from './components/Treatments'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Footer from './components/Footer'
import WhatsAppLink from './components/WhatsAppLink'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Treatments />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
      <WhatsAppLink />
    </div>
  )
}

export default App
