import { motion, useReducedMotion } from 'motion/react'
import { steps } from '../../data/content'
import { Onda, Titulo } from '../ui/Decor'
import { Reveal } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Process() {
  const reduce = useReducedMotion()
  return (
    <section id="como-funciona" aria-labelledby="processo-titulo" className="relative overflow-hidden bg-mar-50 pt-14 pb-36 sm:pt-16 sm:pb-44">
      <div className="container-site">
        <Reveal>
          <Titulo id="processo-titulo" centro antes="Como funciona" texto="Do primeiro contato à" destaque="solução." className="max-w-2xl" />
        </Reveal>

        <div className="relative mt-16">
          <ol className="relative grid gap-x-6 gap-y-14 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                className={`relative flex flex-col items-center rounded-2xl bg-white px-6 pt-0 pb-8 text-center shadow-[0_24px_50px_-30px_rgba(13,36,102,0.45)] ${i % 2 ? 'lg:mt-10' : ''}`}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.8, ease, delay: i * 0.12 }}
              >
                <span
                  aria-hidden
                  className={`-mt-8 grid size-16 place-items-center rounded-full font-display text-2xl font-extrabold text-white ring-[6px] ring-mar-50 ${i % 2 ? 'bg-mar' : 'bg-sol'}`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-noite">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-tinta">{s.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
      <Onda cor="#ffffff" />
    </section>
  )
}
