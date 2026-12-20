import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { services } from '../../data/content'
import { requestContact } from '../../lib/contact'
import { Pontos, Titulo } from '../ui/Decor'
import { MediaSlot } from '../ui/MediaSlot'

const ease = [0.16, 1, 0.3, 1] as const

export function Services() {
  const reduce = useReducedMotion()
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="fundo-grade relative overflow-hidden py-24 sm:py-32">
      <div className="container-site">
        <div className="relative">
          <Titulo id="servicos-titulo" texto="Nossos serviços" sub="Do projeto à manutenção, cuidamos de cada etapa do seu sistema fotovoltaico." />
          <Pontos className="absolute top-2 right-0 hidden size-[66px] text-noite/25 lg:block" />
        </div>

        <ul className="mt-16 flex flex-wrap justify-center gap-7">
          {services.map((s, i) => (
            <motion.li
              key={s.id}
              className="w-full sm:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.17rem)]"
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.9, ease, delay: (i % 3) * 0.1 }}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-md border-2 border-noite bg-white shadow-[6px_6px_0_#10243d] transition-[transform,box-shadow] duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_#10243d]">
                <div className="relative border-b-2 border-noite">
                  <MediaSlot slot={s.image} hoverZoom sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" />
                  <span className="absolute top-0 left-0 bg-noite px-3.5 pt-1 pb-1.5 font-display text-2xl text-white">{s.number}</span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-[1.7rem] leading-tight">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-tinta">{s.summary}</p>
                  <button
                    type="button"
                    onClick={() => requestContact(s.id)}
                    className="mt-6 inline-flex items-center gap-2 self-start font-semibold text-sol-600 transition-colors hover:text-noite"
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
