import { useEffect, useState } from 'react'
import { AnimatePresence, useReducedMotion } from 'motion/react'
import Navbar from './components/Navbar'
import Lightbox from './components/Lightbox'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Education from './sections/Education'
import Footer from './sections/Footer'
import Recognition from './sections/Recognition'
import Contact from './sections/Contact'
import { NAV } from './data/content'
import { startLenis } from './lib/scroll'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useReveal } from './hooks/useReveal'
const IDS = NAV.map(n => n[0])
export default function App() {
  const reduced = useReducedMotion(); const [lb, setLb] = useState(null)
  const active = useScrollSpy(IDS)
  useEffect(() => { if (!reduced) return startLenis() }, [reduced])
  useReveal(reduced)
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-petrol focus:px-4 focus:py-2 focus:text-porcelain">Skip to content</a>
      <Navbar active={active} />
      <main><Hero /><About /><Projects open={setLb} /><Skills /><Education /><Recognition open={setLb} /><Contact /></main>
      <Footer />
      <AnimatePresence>{lb && <Lightbox item={lb} onClose={() => setLb(null)} />}</AnimatePresence>
    </>)
}
