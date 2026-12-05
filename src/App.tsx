import { useEffect } from 'react'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Differentials } from './components/sections/Differentials'
import { Faq } from './components/sections/Faq'
import { Footer } from './components/sections/Footer'
import { Header } from './components/sections/Header'
import { Hero } from './components/sections/Hero'
import { Maintenance } from './components/sections/Maintenance'
import { Process } from './components/sections/Process'
import { Projects } from './components/sections/Projects'
import { Services } from './components/sections/Services'
import { Statement } from './components/sections/Statement'
import { initSmoothScroll, scrollToId } from './lib/scroll'

export default function App() {
  useEffect(() => {
    const destroy = initSmoothScroll()
    const hash = window.location.hash.slice(1)
    if (hash) requestAnimationFrame(() => scrollToId(hash))
    return destroy
  }, [])

  return (
    <>
      <a href="#conteudo" className="sr-only z-[100] rounded-full bg-sol px-5 py-3 font-medium text-noite focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Services />
        <Statement />
        <Maintenance />
        <Differentials />
        <Projects />
        <Process />
        <Contact />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
