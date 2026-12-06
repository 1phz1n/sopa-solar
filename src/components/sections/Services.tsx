import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { services } from '../../data/content'
import { requestContact } from '../../lib/contact'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal, SplitText } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Services() {
  const reduce = useReducedMotion()
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="bg-white py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <SplitText id="servicos-titulo" text="Nossos serviços." highlight={[1]} highlightClass="text-sol-600" className="h-section" />
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg leading-relaxed text-tinta lg:justify-self-end">
              Do projeto à manutenção, cuidamos de cada etapa do seu sistema fotovoltaico.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 flex flex-wrap justify-center gap-6">
          {services.map((s, i) => (
            <motion.li
              key={s.id}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.9, ease, delay: (i % 3) * 0.1 }}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-areia ring-1 ring-noite/5 transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(16,36,61,0.35)]">
                <div className="relative">
                  <MediaSlot slot={s.image} hoverZoom sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" />
                  <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-full bg-white font-display text-lg font-bold text-noite shadow-md">
                    {s.number}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="h-card text-2xl leading-tight uppercase">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-tinta">{s.summary}</p>
                  <button
                    type="button"
                    onClick={() => requestContact(s.id)}
                    className="mt-6 inline-flex items-center gap-2 self-start font-medium text-sol-600 transition-colors hover:text-noite"
                    aria-label={`Solicitar: ${s.title}`}
                  >
                    Solicitar
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </button>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
