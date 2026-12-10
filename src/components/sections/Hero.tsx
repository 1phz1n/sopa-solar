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
        className="container-site flex flex-col items-center justify-center pt-28 pb-24 text-center sm:pt-32 lg:pb-28"
        style={reduce ? undefined : { y: textY, opacity: fade }}
      >
        <motion.p
          className="flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.32em] text-sol uppercase sm:text-xs"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.15 }}
        >
          <span className="h-px w-8 bg-sol/60 sm:w-12" aria-hidden />
          Energia solar
          <span className="h-px w-8 bg-sol/60 sm:w-12" aria-hidden />
        </motion.p>
        <SplitText
          as="h1"
          immediate
          delay={0.3}
          text="Serviços e manutenção em energia solar."
          highlight={[4, 5]}
          className="mt-6 max-w-[15ch] font-display text-[2.6rem] leading-[1] font-bold tracking-[-0.01em] text-balance uppercase xs:text-[3rem] sm:text-[3.8rem] lg:text-[4.6rem] xl:text-[5.2rem]"
        />
        <motion.p
          className="mt-6 max-w-xl text-balance text-base leading-relaxed text-white/80 sm:text-lg lg:text-xl"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.85 }}
        >
          Cuidamos do seu sistema fotovoltaico do início ao fim.
        </motion.p>
        <motion.div
          className="mt-9 flex w-full flex-col items-stretch gap-3 xs:w-auto xs:flex-row xs:justify-center"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1 }}
        >
          <Button size="lg" onClick={() => requestContact()}>
            Solicitar atendimento
          </Button>
          <Button size="lg" variant="ghost-light" icon={<ArrowDown className="size-[1.05rem]" />} onClick={() => scrollToId('servicos')}>
            Conhecer os serviços
          </Button>
        </motion.div>
        <motion.ul
          className="mt-12 grid w-full max-w-3xl grid-cols-2 overflow-hidden rounded-md border border-white/15 bg-white/[0.06] backdrop-blur-sm sm:mt-14 sm:grid-cols-4"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.15 }}
        >
          {['Instalação', 'Manutenção', 'Relocação', 'Padronização'].map((t, i) => (
            <li
              key={t}
              className={`flex flex-col items-center gap-1 px-3 py-4 sm:py-5 ${i % 2 ? 'border-l border-white/15' : ''} ${i > 1 ? 'border-t border-white/15 sm:border-t-0' : ''} ${i === 2 ? 'sm:border-l' : ''}`}
            >
              <span className="font-display text-xs font-semibold text-sol">0{i + 1}</span>
              <span className="text-sm font-medium text-white sm:text-[0.95rem]">{t}</span>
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
        <span className="relative block h-12 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2.2s_ease-in-out_infinite] bg-sol" />
        </span>
      </motion.button>
    </section>
  )
}
