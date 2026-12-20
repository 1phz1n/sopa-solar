import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { faq } from '../../data/content'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Titulo } from '../ui/Decor'
import { Reveal } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()
  return (
    <section id="duvidas" aria-labelledby="faq-titulo" className="fundo-grade relative overflow-hidden py-24 sm:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Titulo id="faq-titulo" texto="Dúvidas" sub="Perguntas frequentes." />
              <p className="mt-5 max-w-xs leading-relaxed text-tinta">Não encontrou o que procurava? Fale com a gente.</p>
              <Button variant="noite" className="mt-6" onClick={() => requestContact()}>
                Tirar uma dúvida
              </Button>
            </Reveal>
          </div>
        </div>
        <ul className="space-y-4 lg:col-span-7">
          {faq.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={item.q} delay={i * 0.05}>
                <div
                  className={`rounded-md border-2 border-noite px-5 transition-colors duration-300 sm:px-7 ${
                    isOpen ? 'bg-noite text-white shadow-[6px_6px_0_#ff7a00]' : 'bg-white text-noite'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`${uid}-q${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`${uid}-a${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold tracking-tight sm:py-6"
                    >
                      <span>{item.q}</span>
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-[4px] transition-colors duration-300 ${
                          isOpen ? 'bg-sol text-noite' : 'bg-noite text-white group-hover:bg-sol group-hover:text-noite'
                        }`}
                      >
                        <Plus className={`size-4 transition-transform duration-500 ease-out-expo ${isOpen ? 'rotate-45' : ''}`} strokeWidth={2.5} aria-hidden />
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
                        <p className="max-w-2xl pr-14 pb-6 leading-relaxed text-white/80">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
