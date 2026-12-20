import { ArrowRight, ClipboardCheck, MoveRight, Wrench, Zap } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { whatsappLink } from '../../data/site'
import { requestContact } from '../../lib/contact'
import { Nuvem, Onda, Painel3D } from '../ui/Decor'

const ease = [0.16, 1, 0.3, 1] as const

const destaques = [
  { icon: ClipboardCheck, nome: 'Projeto e homologação' },
  { icon: Wrench, nome: 'Manutenção' },
  { icon: MoveRight, nome: 'Relocação' },
  { icon: Zap, nome: 'Padronização' },
]

export function Hero() {
  const reduce = useReducedMotion()
  const surge = (delay: number, y = 26) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay },
  })
  const wa = whatsappLink('Olá, Sopa Solar! Gostaria de um orçamento.')

  return (
    <section id="inicio" aria-label="Apresentação" className="relative isolate overflow-hidden bg-sol">
      {/* bloco azul com a borda em curva; o laranja fica por trás */}
      <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="none" className="absolute inset-0 -z-10 hidden size-full lg:block">
        <path d="M0 0 H1080 C 900 170, 980 320, 850 480 C 730 630, 520 600, 330 690 C 190 755, 90 800, 0 840 Z" fill="#1f4fd8" />
        <path d="M1098 0 C 918 178, 1000 326, 872 488 C 752 640, 540 612, 350 702 C 210 768, 100 815, 0 856" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" />
      </svg>
      <svg aria-hidden viewBox="0 0 400 900" preserveAspectRatio="none" className="absolute inset-0 -z-10 size-full lg:hidden">
        <path d="M0 0 H400 V 560 C 300 620, 140 560, 0 640 Z" fill="#1f4fd8" />
      </svg>
      {/* brilho suave no azul */}
      <div aria-hidden className="absolute top-[-20%] left-[-10%] -z-10 size-[60vw] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.14),transparent_60%)]" />

      <div className="container-site relative grid min-h-[100svh] items-center gap-6 pt-28 pb-14 lg:min-h-[52rem] lg:grid-cols-[1fr_1.05fr] lg:pt-24 lg:pb-16">
        {/* texto */}
        <div className="relative z-10 text-white">
          <motion.p {...surge(0.1)} className="font-display text-xl font-semibold sm:text-2xl">
            Serviços técnicos e
          </motion.p>
          <motion.p {...surge(0.18)} className="mt-1 font-display text-[2.1rem] leading-tight font-extrabold text-sol sm:text-[2.8rem]">
            manutenção em
          </motion.p>
          <motion.h1 {...surge(0.26)} className="h-display mt-1">
            <span className="sr-only">Serviços técnicos e manutenção em energia solar</span>
            <span aria-hidden className="block">Energia</span>
            <span aria-hidden className="block text-sol">Solar</span>
          </motion.h1>
          <motion.p {...surge(0.4)} className="mt-6 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
            Instalação, manutenção, relocação e padronização de sistemas fotovoltaicos.
          </motion.p>
          <motion.div {...surge(0.5)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="button"
              onClick={() => requestContact()}
              className="group inline-flex h-13 items-center gap-3 rounded-md bg-sol pr-2 pl-6 font-semibold text-noite shadow-[0_12px_30px_-10px_rgba(255,122,0,0.8)] transition hover:bg-sol-300"
            >
              Solicitar orçamento
              <span className="grid size-9 place-items-center rounded-md bg-noite text-white transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-4" />
              </span>
            </button>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="font-medium text-white underline decoration-white/40 underline-offset-4 transition hover:decoration-white">
                Falar no WhatsApp
              </a>
            )}
          </motion.div>
        </div>

        {/* painel com nuvens */}
        <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <motion.p
            {...surge(0.7, 10)}
            className="absolute top-[4%] left-[2%] z-10 hidden -rotate-[8deg] font-display sm:block leading-tight font-bold text-white lg:top-[2%] lg:left-[-2%]"
          >
            <span className="block text-sm sm:text-base">Instalação com</span>
            <span className="block text-2xl text-sol sm:text-[2rem] lg:text-white">projeto e</span>
            <span className="block text-base sm:text-lg">homologação</span>
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 60, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.3, ease, delay: 0.3 }}
            className="relative"
          >
            <div className="animate-[flutua_7s_ease-in-out_infinite] motion-reduce:animate-none">
              <Painel3D className="mx-auto w-[46%] sm:w-[48%] lg:w-[50%]" />
            </div>
          </motion.div>
          <Nuvem className="absolute top-[14%] left-[16%] w-[26%] animate-[flutua-lento_9s_ease-in-out_infinite] motion-reduce:animate-none" />
          <Nuvem className="absolute right-[4%] bottom-[22%] w-[30%] animate-[flutua-lento_11s_ease-in-out_infinite_reverse] motion-reduce:animate-none" />
          <Nuvem className="absolute right-[18%] bottom-[16%] w-[14%] opacity-90" />

          {/* destaques em curva */}
          <ul className="relative z-10 -mt-[6%] grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 lg:absolute lg:right-0 lg:bottom-[-4%] lg:left-[4%] lg:mt-0 lg:flex lg:items-start lg:justify-between">
            {destaques.map(({ icon: Icon, nome }, i) => (
              <motion.li
                key={nome}
                {...surge(0.9 + i * 0.1, 14)}
                className={`flex items-center gap-2.5 ${['lg:-translate-y-16', 'lg:-translate-y-6', 'lg:translate-y-1', 'lg:translate-y-4'][i]}`}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-mar shadow-[0_8px_20px_-6px_rgba(13,36,102,0.5)] ring-4 ring-white/30">
                  <Icon className="size-[1.1rem]" strokeWidth={2} />
                </span>
                <span className="text-[0.82rem] leading-tight font-semibold text-noite">{nome}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <Onda cor="#ffffff" variante={2} />
    </section>
  )
}
