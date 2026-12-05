import { ArrowDown } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { images } from '../../data/assets'
import { services } from '../../data/content'
import { requestService } from '../../lib/events'
import { scrollToId } from '../../lib/scroll'
import { Button } from '../ui/Button'
import { SplitText } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} id="inicio" aria-label="Apresentação" className="relative isolate flex min-h-[100svh] overflow-hidden bg-noite text-areia">
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { y: imgY }}
        initial={reduce ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
      >
        <img
          src={images.hero.src}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="size-full object-cover object-[70%_50%]"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-noite via-noite/85 to-noite/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-noite to-transparent" />

      <motion.div
        className="container-site flex flex-col justify-end pt-32 pb-14 sm:pb-20 lg:justify-center lg:pt-36"
        style={reduce ? undefined : { y: textY, opacity: fade }}
      >
        <SplitText
          as="h1"
          immediate
          delay={0.3}
          text="Seu sistema solar merece cuidado especializado."
          highlight={[4, 5]}
          highlightClass="text-sol"
          className="h-display max-w-[13ch] text-balance"
        />

        <motion.p
          className="mt-7 max-w-xl text-base leading-relaxed text-areia/80 sm:text-lg"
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
          className="mt-14 flex max-w-3xl flex-wrap gap-x-6 gap-y-2 border-t border-areia/15 pt-6 text-sm text-areia/70"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.25 }}
        >
          {services.map((s) => (
            <li key={s.id} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-sol" aria-hidden />
              {s.short}
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollToId('sobre')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 p-2 lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        aria-label="Rolar para a próxima seção"
      >
        <span className="relative block h-12 w-px overflow-hidden bg-areia/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-sol" />
        </span>
      </motion.button>
    </section>
  )
}
