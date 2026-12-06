import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { faq } from '../../data/content'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Reveal, SplitText } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()
  return (
    <section id="duvidas" aria-labelledby="faq-titulo" className="bg-areia py-24 sm:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SplitText id="faq-titulo" text="Perguntas frequentes." className="h-section" highlight={[1]} highlightClass="text-sol-600" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xs leading-relaxed text-tinta">Não encontrou o que procurava? Fale com a gente.</p>
              <Button variant="noite" className="mt-6" onClick={() => requestContact()}>
                Tirar uma dúvida
              </Button>
            </Reveal>
          </div>
        </div>
        <ul className="divide-y divide-noite/10 border-y border-noite/10 lg:col-span-7 lg:col-start-6">
          {faq.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={item.q} delay={i * 0.05}>
                <h3>
                  <button
                    type="button"
                    id={`${uid}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium tracking-tight sm:py-7 sm:text-xl"
                  >
                    <span className="transition-colors group-hover:text-noite-700">{item.q}</span>
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-noite/15 transition-all duration-500 ease-out-expo ${
                        isOpen ? 'rotate-45 bg-sol ring-sol' : 'group-hover:ring-noite/40'
                      }`}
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
                      <p className="max-w-2xl pb-7 pr-14 leading-relaxed text-tinta">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
