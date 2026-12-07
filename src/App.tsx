import { useEffect } from 'react'
import { About } from './components/sections/About'
import { Coverage } from './components/sections/Coverage'
import { Faq } from './components/sections/Faq'
import { Process } from './components/sections/Process'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/sections/Footer'
import { Header } from './components/sections/Header'
import { Hero } from './components/sections/Hero'
import { Maintenance } from './components/sections/Maintenance'
import { Services } from './components/sections/Services'
import { WhatsAppChat } from './components/ui/WhatsAppChat'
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
        <Coverage />
        <Maintenance />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppChat />
    </>
  )
}
