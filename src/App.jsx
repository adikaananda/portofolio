import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Assistant from './components/Assistant'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Screens from './sections/Screens'
import Projects from './sections/Projects'
import Achievements from './sections/Achievements'
import Gallery from './sections/Gallery'
import Journey from './sections/Journey'
import Contact from './sections/Contact'
import { useReveal } from './lib/useReveal'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Screens />
        <Achievements />
        <Gallery />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <Assistant />
    </>
  )
}
