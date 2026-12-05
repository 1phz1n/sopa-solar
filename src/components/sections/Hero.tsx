import { ArrowDown } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { images } from '../../data/assets'
import { services } from '../../data/content'
import { requestService } from '../../lib/events'
import { scrollToId } from '../../lib/scroll'
import { Button } from '../ui/Button'
import { MediaSlot } from '../ui/MediaSlot'
import { SplitText } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} id="inicio" aria-label="Apresentação" className="relative isolate overflow-hidden bg-noite text-areia">
      {/* Grade de células + sol — elementos gráficos discretos derivados do símbolo */}
      <div className="cells pointer-events-none absolute inset-0 -z-10 text-areia opacity-[0.035] [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_75%)]" />
      <SunRays />

      <div className="container-site grid min-h-[100svh] items-center gap-12 pt-28 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-32 lg:pb-24">
        <motion.div className="lg:col-span-7" style={reduce ? undefined : { y: textY, opacity: fade }}>
          <motion.p
            className="eyebrow text-sol"
            initial={reduce ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
          >
            Serviços técnicos em energia solar fotovoltaica
          </motion.p>

          <SplitText
            as="h1"
            immediate
            delay={0.3}
            text="Seu sistema solar merece cuidado especializado."
            highlight={[4, 5]}
            className="h-display mt-6 max-w-[14ch] text-balance"
          />

          <motion.p
            className="mt-7 max-w-xl text-base leading-relaxed text-areia/75 sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.85 }}
          >
            Relocação, instalação, manutenção e padronização de sistemas fotovoltaicos. Soluções técnicas para quem já
            investiu em energia solar.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1 }}
          >
            <Button size="lg" onClick={() => requestService()}>
              Solicitar atendimento
            </Button>
            <Button size="lg" variant="ghost-light" icon={<ArrowDown className="size-[1.05rem]" />} onClick={() => scrollToId('servicos')}>
              Conhecer nossos serviços
            </Button>
          </motion.div>

          <motion.ul
            aria-label="Serviços"
            className="mt-12 flex flex-wrap gap-x-5 gap-y-2 border-t border-areia/10 pt-6 text-[0.8rem] text-areia/55"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.25 }}
          >
            {services.map((s) => (
              <li key={s.id} className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-sol" aria-hidden />
                {s.short}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="relative lg:col-span-5">
          <motion.div
            className="relative ml-auto w-full max-w-md lg:max-w-none"
            initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.4, ease, delay: 0.4 }}
          >
            <motion.div style={reduce ? undefined : { y: imgY }}>
              <MediaSlot slot={images.hero} tone="dark" priority className="rounded-[1.75rem]" sizes="(min-width:1024px) 40vw, 90vw" />
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute top-[38%] -left-2 w-[38%] max-w-[12rem] sm:-left-6 lg:-left-16"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease, delay: 1.1 }}
          >
            <MediaSlot slot={images.heroDetail} compact className="rounded-2xl shadow-2xl shadow-noite-950/60 ring-4 ring-noite" />
          </motion.div>

          <motion.div
            className="absolute -top-4 right-4 rounded-full bg-areia px-4 py-2 text-xs font-medium text-noite shadow-lg sm:right-6"
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 1.4 }}
          >
            Somente serviços · não vendemos kits
          </motion.div>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToId('sobre')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] tracking-[0.25em] text-areia/40 uppercase transition-colors hover:text-areia/80 lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        aria-label="Rolar para a próxima seção"
      >
        Role
        <span className="relative block h-10 w-px overflow-hidden bg-areia/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-sol" />
        </span>
      </motion.button>
    </section>
  )
}

function SunRays() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 400"
      className="pointer-events-none absolute -top-40 -right-40 -z-10 size-[44rem] text-sol opacity-[0.07] motion-safe:animate-[spin_120s_linear_infinite]"
    >
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={i} x1="200" y1="40" x2="200" y2="90" stroke="currentColor" strokeWidth="6" strokeLinecap="round" transform={`rotate(${i * 15} 200 200)`} />
      ))}
      <circle cx="200" cy="200" r="80" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
