import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { steps } from '../../data/content'
import { Reveal, SplitText } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="como-funciona" aria-labelledby="processo-titulo" className="bg-white py-24 sm:py-32">
      <div className="container-site">
        <SplitText id="processo-titulo" text="Do primeiro contato à solução." highlight={[4]} highlightClass="text-sol-600" className="h-section max-w-[14ch]" />

        <ol ref={ref} className="relative mt-16 grid gap-12 pl-12 lg:mt-20 lg:grid-cols-4 lg:gap-8 lg:pt-14 lg:pl-0">
          <span aria-hidden className="absolute top-2 bottom-2 left-[0.6875rem] w-px bg-areia-300 lg:top-[0.6875rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto">
            <motion.span
              className="absolute inset-0 hidden origin-left bg-sol lg:block"
              style={reduce ? { scaleX: 1 } : { scaleX: progress }}
            />
            <motion.span className="absolute inset-0 origin-top bg-sol lg:hidden" style={reduce ? { scaleY: 1 } : { scaleY: progress }} />
          </span>

          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <motion.span
                aria-hidden
                className="absolute top-0.5 -left-12 grid size-6 place-items-center rounded-full bg-sol ring-8 ring-white lg:-top-14 lg:left-0"
                initial={reduce ? false : { scale: 0.3, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: '0px 0px -20% 0px' }}
                transition={{ duration: 0.6, ease, delay: i * 0.15 }}
              >
                <span className="size-2 rounded-full bg-white" />
              </motion.span>
              <Reveal delay={i * 0.12}>
                <p className="font-display text-5xl font-extrabold text-areia-300 tabular-nums" aria-hidden>
                  0{i + 1}
                </p>
                <h3 className="h-card mt-2 text-2xl uppercase sm:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-xs leading-relaxed text-tinta">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
