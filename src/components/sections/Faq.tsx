import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { faq } from '../../data/content'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Onda, Titulo } from '../ui/Decor'
import { Reveal } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()
  return (
    <section id="duvidas" aria-labelledby="faq-titulo" className="relative overflow-hidden bg-white pt-14 pb-36 sm:pt-16 sm:pb-44">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Titulo id="faq-titulo" antes="Dúvidas" texto="Perguntas" destaque="frequentes." />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xs leading-relaxed text-tinta">Não encontrou o que procurava? Fale com a gente.</p>
              <Button variant="mar" className="mt-6" onClick={() => requestContact()}>
                Tirar uma dúvida
              </Button>
            </Reveal>
          </div>
        </div>
        <ul className="space-y-4 lg:col-span-7 lg:col-start-6">
          {faq.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={item.q} delay={i * 0.05}>
                <div className={`rounded-xl px-5 transition-colors duration-300 sm:px-7 ${isOpen ? 'bg-mar text-white' : 'bg-mar-50 text-noite'}`}>
                <h3>
                  <button
                    type="button"
                    id={`${uid}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold tracking-tight sm:py-6 sm:text-xl"
                  >
                    <span>{item.q}</span>
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full transition-all duration-500 ease-out-expo ${isOpen ? 'rotate-45 bg-sol text-white' : 'bg-white text-mar group-hover:bg-sol group-hover:text-white'}`}
                    >
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${uid}-a${i}`}
                      role="region"
                      aria-labelledby={`${uid}-q${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pr-14 pb-6 leading-relaxed text-white/85">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
      <Onda cor="#1f4fd8" variante={2} />
    </section>
  )
}
