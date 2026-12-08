import { ArrowDown } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { images } from '../../data/assets'
import { requestContact } from '../../lib/contact'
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
    <section ref={ref} id="inicio" aria-label="Apresentação" className="relative isolate flex min-h-[100svh] overflow-hidden bg-noite text-white">
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { y: imgY }}
        initial={reduce ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
      >
        <img src={images.hero.src} alt="" fetchPriority="high" decoding="async" className="size-full object-cover object-[70%_50%]" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-noite/70" />

      <motion.div
        className="container-site flex flex-col justify-end pt-32 pb-20 sm:pb-24 lg:justify-center lg:pt-24"
        style={reduce ? undefined : { y: textY, opacity: fade }}
      >
        <SplitText
          as="h1"
          immediate
          delay={0.3}
          text="Serviços e manutenção em energia solar."
          highlight={[4, 5]}
          className="font-display text-[2.1rem] leading-[1.04] font-bold tracking-[-0.01em] uppercase xs:text-[2.4rem] sm:text-[2.75rem] lg:text-[3.4rem] max-w-[18ch] text-balance"
        />
        <motion.p
          className="mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-lg"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.85 }}
        >
          Instalação, manutenção, relocação e padronização de sistemas fotovoltaicos.
        </motion.p>
        <motion.div
          className="mt-8"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1 }}
        >
          <div className="flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <Button size="lg" onClick={() => requestContact()}>
              Solicitar atendimento
            </Button>
            <Button size="lg" variant="ghost-light" icon={<ArrowDown className="size-[1.05rem]" />} onClick={() => scrollToId('servicos')}>
              Conhecer os serviços
            </Button>
          </div>
        </motion.div>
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
        <span className="relative block h-12 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-sol" />
        </span>
      </motion.button>
    </section>
  )
}
