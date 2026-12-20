import { ArrowRight, ClipboardCheck, Move, PlugZap, Wrench, Zap, type LucideIcon } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { services, type ServiceId } from '../../data/content'
import { requestContact } from '../../lib/contact'
import { Onda, Titulo } from '../ui/Decor'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const
const icones: Record<ServiceId, LucideIcon> = {
  relocacao: Move,
  instalacao: ClipboardCheck,
  manutencao: Wrench,
  padronizacao: Zap,
  adequacao: PlugZap,
}

export function Services() {
  const reduce = useReducedMotion()
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="relative isolate overflow-hidden bg-mar pt-36 pb-40 text-white sm:pt-44 sm:pb-48">
      <Onda cor="#ffffff" lado="cima" />
      {/* curva clara ao fundo, como na hero */}
      <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-10 size-full">
        <path d="M-20 260 C 380 120, 760 420, 1460 180" fill="none" stroke="white" strokeOpacity="0.18" strokeWidth="2" />
        <path d="M-20 820 C 420 620, 980 900, 1460 640" fill="none" stroke="white" strokeOpacity="0.12" strokeWidth="2" />
      </svg>
      <div aria-hidden className="absolute -top-40 -right-40 -z-10 size-[30rem] rounded-full bg-mar-600" />

      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <Titulo id="servicos-titulo" claro antes="O que fazemos" texto="Nossos" destaque="serviços." />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg leading-relaxed text-white/80 lg:justify-self-end">
              Do projeto à manutenção, cuidamos de cada etapa do seu sistema fotovoltaico.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 flex flex-wrap justify-center gap-6">
          {services.map((s, i) => {
            const Icone = icones[s.id]
            return (
              <motion.li
                key={s.id}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.9, ease, delay: (i % 3) * 0.1 }}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white text-noite shadow-[0_30px_60px_-30px_rgba(8,20,70,0.6)] transition-transform duration-500 ease-out-expo hover:-translate-y-1.5">
                  <div className="relative">
                    <MediaSlot slot={s.image} hoverZoom sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" />
                    <span className="absolute -bottom-7 left-6 grid size-14 place-items-center rounded-full bg-sol text-white ring-4 ring-white">
                      <Icone className="size-6" aria-hidden />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-6 pt-11 pb-6 sm:px-7">
                    <h3 className="font-display text-xl leading-snug font-bold">{s.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-tinta">{s.summary}</p>
                    <button
                      type="button"
                      onClick={() => requestContact(s.id)}
                      className="mt-6 inline-flex items-center gap-2 self-start font-semibold text-mar transition-colors hover:text-sol"
                      aria-label={`Solicitar: ${s.title}`}
                    >
                      Solicitar
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </button>
                  </div>
                </article>
              </motion.li>
            )
          })}
        </ul>
      </div>
      <Onda cor="#ff7a00" variante={2} />
    </section>
  )
}
