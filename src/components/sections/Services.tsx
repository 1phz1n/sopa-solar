import { motion, useReducedMotion } from 'motion/react'
import { services } from '../../data/content'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal, SplitText } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Services() {
  const reduce = useReducedMotion()
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="bg-white py-24 sm:py-32">
      <div className="container-site">
        <SplitText id="servicos-titulo" text="Nossos serviços." highlight={[1]} highlightClass="text-sol-600" className="h-section" />

        <ul className="mt-14 flex flex-wrap justify-center gap-x-6 gap-y-14">
          {services.map((s, i) => (
            <li key={s.id} className="group w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <motion.div
                initial={reduce ? false : { clipPath: 'inset(10% 10% 10% 10% round 1.5rem)', opacity: 0.3 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 1rem)', opacity: 1 }}
                viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                transition={{ duration: 1.2, ease, delay: (i % 3) * 0.1 }}
              >
                <MediaSlot slot={s.image} hoverZoom parallax={4} className="rounded-2xl" sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" />
              </motion.div>
              <Reveal delay={0.15 + (i % 3) * 0.1}>
                <h3 className="h-card mt-6 text-2xl uppercase transition-colors duration-300 group-hover:text-sol-600">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-tinta">{s.summary}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
