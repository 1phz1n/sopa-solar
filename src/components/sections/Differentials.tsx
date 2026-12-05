import { motion, useReducedMotion } from 'motion/react'
import { pillars } from '../../data/content'
import { Symbol } from '../ui/Logo'
import { Reveal, SplitText } from '../ui/Reveal'

export function Differentials() {
  const reduce = useReducedMotion()
  return (
    <section aria-labelledby="diferenciais-titulo" className="relative isolate overflow-hidden bg-noite py-24 text-areia sm:py-32 lg:py-40">
      <div className="cells pointer-events-none absolute inset-0 -z-10 text-areia opacity-[0.03]" />
      <div className="container-site grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="eyebrow text-sol">Diferenciais</p>
            </Reveal>
            <SplitText id="diferenciais-titulo" text="Cuidado técnico em cada detalhe." className="h-section mt-6 max-w-[12ch] text-balance" highlight={[3, 4, 5]} />
            <Reveal delay={0.2}>
              <motion.div
                className="mt-12 w-24"
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Symbol variant="branco" className="h-auto w-full opacity-90" />
              </motion.div>
            </Reveal>
          </div>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-3xl bg-areia/10 sm:grid-cols-2 lg:col-span-8">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="group relative bg-noite p-8 sm:p-10 lg:min-h-[22rem]">
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-sol transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
              <span className="text-sm font-medium text-sol tabular-nums">0{i + 1}</span>
              <h3 className="mt-14 text-2xl font-semibold tracking-tight sm:mt-20 lg:mt-28">{p.title}</h3>
              <p className="mt-4 leading-relaxed text-areia/65">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
