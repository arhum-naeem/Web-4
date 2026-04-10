import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import ServiceAreas from './components/ServiceAreas'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <TrustStrip />
      <Services />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <ServiceAreas />
      <FinalCTA />
      <Footer />
    </div>
  )
}

export default App
