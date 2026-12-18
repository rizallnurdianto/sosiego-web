import { BackToTop } from './components/BackToTop'
import { Navbar } from './components/Navbar'
import { useMotion } from './hooks/useMotion'
import { About } from './sections/About'
import { Footer } from './sections/Footer'
import { Gallery } from './sections/Gallery'
import { Hero } from './sections/Hero'
import { Menu } from './sections/Menu'
import { Reviews } from './sections/Reviews'
import { Story } from './sections/Story'
import { Visit } from './sections/Visit'

export default function App() {
  useMotion()

  return (
    <div className="landing">
      <Navbar />
      <BackToTop />
      <main>
        <Hero />
        <About />
        <Menu />
        <Story />
        <Gallery />
        <Reviews />
        <Visit />
      </main>
      <Footer />
    </div>
  )
}
