import { motion, useReducedMotion } from 'motion/react'
import { steps } from '../../data/content'
import { Pontos, Titulo } from '../ui/Decor'
import { Reveal } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Process() {
  const reduce = useReducedMotion()
  return (
    <section id="como-funciona" aria-labelledby="processo-titulo" className="fundo-grade-escuro relative overflow-hidden py-24 text-white sm:py-32">
      <div className="container-site">
        <div className="relative">
          <Reveal>
            <Titulo id="processo-titulo" claro texto="Como funciona" sub="Do primeiro contato à solução." />
          </Reveal>
          <Pontos className="absolute top-2 right-0 hidden size-[66px] text-white/25 lg:block" />
        </div>

        <ol className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative rounded-md border border-white/15 bg-noite p-7"
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.8, ease, delay: i * 0.12 }}
            >
              <span aria-hidden className="font-display text-7xl leading-none text-sol">
                0{i + 1}
              </span>
              <h3 className="mt-5 font-display text-3xl">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-white/65">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
