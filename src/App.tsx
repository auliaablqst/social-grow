import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhoWeAre from './components/WhoWeAre'
import OurVisionMission from './components/OurVisionMission'
import HowItWorks from './components/HowItWorks'
import HowWeWork from './components/HowWeWork'
import Service from './components/Service'
import Portfolio from './components/Portfolio'
import Review from './components/Review'
import Contact from './components/Contact'
import StartAProject from './components/StartAProject'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <WhoWeAre />
        <OurVisionMission />
        <HowItWorks />
        <HowWeWork />
        <Service />
        <Portfolio />
        <Review />
        <Contact />
        <StartAProject />
      </main>
      <Footer />
    </div>
  )
}

export default App
