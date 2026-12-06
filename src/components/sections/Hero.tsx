import { motion, useReducedMotion } from 'motion/react'
import { images } from '../../data/assets'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease, delay } }

  return (
    <section id="inicio" aria-label="Apresentação" className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-noite text-white lg:items-center">
      <img src={images.hero.src} alt="" fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 size-full object-cover object-[70%_50%]" />
      <div className="absolute inset-0 -z-10 bg-noite/70" />

      <div className="container-site pt-32 pb-16 sm:pb-24 lg:pt-24 lg:pb-0">
        <motion.h1 {...fade(0.1)} className="h-display max-w-[14ch]">
          Seu sistema solar merece <span className="text-sol">cuidado especializado.</span>
        </motion.h1>
        <motion.p {...fade(0.25)} className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
          Relocação, instalação, manutenção e padronização de sistemas fotovoltaicos.
        </motion.p>
        <motion.div {...fade(0.4)} className="mt-9">
          <Button size="lg" onClick={() => requestContact()}>
            Solicitar atendimento
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
