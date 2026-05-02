import Navbar from './components/Navbar'
import IntroScene from './components/IntroScene'
import Hero from './components/Hero'
import CinematicScenes from './components/CinematicScenes'
import Outcomes from './components/Outcomes'
import FinalCTA from './components/FinalCTA'
import AboutContact from './components/AboutContact'
import Footer from './components/Footer'
import CursorTrail from "./components/CursorTrail";
export default function App() {
  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden">
      <Navbar />
      <CursorTrail />
      <IntroScene />
      <Hero />
      <CinematicScenes />
      <Outcomes />
      <FinalCTA />
      <AboutContact />
      <Footer />
    </div>
  )
}
