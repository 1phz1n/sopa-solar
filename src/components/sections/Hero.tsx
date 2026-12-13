import { ArrowDown, MoveRight, Plus, Sun, Wrench, Zap } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { services } from '../../data/content'
import { site, whatsappLink } from '../../data/site'
import { requestContact } from '../../lib/contact'
import { scrollToId } from '../../lib/scroll'
import { Button } from '../ui/Button'
import { WhatsAppIcon } from '../ui/WhatsAppChat'

const ease = [0.16, 1, 0.3, 1] as const

const destaques = [
  { icon: Sun, title: 'Instalação', text: 'Projeto e homologação' },
  { icon: Wrench, title: 'Manutenção', text: 'Preventiva e corretiva' },
  { icon: MoveRight, title: 'Relocação', text: 'Desmontagem e reinstalação' },
  { icon: Zap, title: 'Padronização', text: 'Padrão de entrada' },
]

const miniaturas = services.filter((s) => s.id !== 'instalacao').slice(0, 4)

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const wa = whatsappLink('Olá! Gostaria de solicitar um atendimento.')

  const surge = (delay: number, y = 24) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease, delay },
  })

  return (
    <section ref={ref} id="inicio" aria-label="Apresentação" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#0b1a2c] text-white">
      {/* faixa diagonal laranja */}
      <motion.div
        aria-hidden
        className="absolute top-[5.25rem] right-[7%] bottom-0 -z-10 hidden w-[19vw] bg-sol lg:block"
        initial={reduce ? false : { opacity: 0, x: 80, skewX: -14 }}
        animate={{ opacity: 1, x: 0, skewX: -14 }}
        transition={{ duration: 1.4, ease, delay: 0.1 }}
      />
      {/* textura de pontos */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 -z-10 hidden w-[55%] opacity-40 [background-image:radial-gradient(rgba(255,122,0,0.55)_1px,transparent_1.4px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_65%)] lg:block"
      />

      <div className="container-site grid flex-1 items-center gap-12 pt-28 pb-12 sm:pt-32 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:pt-24 lg:pb-8">
        {/* texto */}
        <div>
          <motion.p {...surge(0.1, 12)} className="text-[0.7rem] font-medium tracking-[0.34em] text-white/80 uppercase sm:text-xs">
            {site.slogan}
          </motion.p>
          <motion.span
            aria-hidden
            className="mt-5 block h-[3px] w-12 origin-left bg-sol"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.3 }}
          />
          <h1 className="mt-6 font-display leading-[0.92] font-bold tracking-[-0.01em] uppercase">
            <span className="-mt-[0.14em] block overflow-hidden pt-[0.14em] pb-[0.04em]">
              <motion.span className="block text-[2.9rem] xs:text-[3.4rem] sm:text-[4.6rem] lg:text-[4.1rem] xl:text-[4.8rem] 2xl:text-[5.6rem]" initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.35 }}>
                Serviços e
              </motion.span>
            </span>
            <span className="-mt-[0.14em] block overflow-hidden pt-[0.14em] pb-[0.04em]">
              <motion.span className="block text-[2.9rem] xs:text-[3.4rem] sm:text-[4.6rem] lg:text-[4.1rem] xl:text-[4.8rem] 2xl:text-[5.6rem]" initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.45 }}>
                manutenção
              </motion.span>
            </span>
            <span className="-mt-[0.14em] block overflow-hidden pt-[0.14em] pb-[0.04em]">
              <motion.span className="block text-[2.9rem] text-sol xs:text-[3.4rem] sm:text-[4.6rem] lg:text-[4.1rem] xl:text-[4.8rem] 2xl:text-[5.6rem]" initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.55 }}>
                em energia solar.
              </motion.span>
            </span>
          </h1>
          <motion.p {...surge(0.85)} className="mt-6 max-w-[26rem] text-base leading-relaxed text-white/75 sm:text-lg">
            Instalação, manutenção, relocação e padronização de sistemas fotovoltaicos.
          </motion.p>
          <motion.div {...surge(1)} className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <Button size="lg" onClick={() => requestContact()}>
              Solicitar atendimento
            </Button>
            <Button size="lg" variant="ghost-light" icon={<ArrowDown className="size-[1.05rem]" />} onClick={() => scrollToId('servicos')}>
              Conhecer os serviços
            </Button>
          </motion.div>
          <motion.div {...surge(1.15)} className="mt-9 flex items-center gap-4">
            <div className="flex -space-x-3">
              {miniaturas.map((s) => (
                <img key={s.id} src={s.image.src} alt="" loading="lazy" className="size-11 rounded-full object-cover ring-2 ring-[#0b1a2c]" />
              ))}
              <span className="grid size-11 place-items-center rounded-full bg-sol text-noite ring-2 ring-[#0b1a2c]" aria-hidden>
                <Plus className="size-5" strokeWidth={2.25} />
              </span>
            </div>
            <p className="text-sm leading-snug text-white/80 sm:text-[0.95rem]">
              Soluções completas
              <br />
              <span className="font-medium text-sol">{services.length} serviços</span> para o seu sistema
            </p>
          </motion.div>
        </div>

        {/* imagem */}
        <div className="relative mx-auto w-full max-w-[34rem] lg:mr-0">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-md shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] sm:aspect-[5/4] lg:aspect-[4/5] lg:max-h-[calc(100svh-15rem)] lg:w-auto lg:mx-auto"
            initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.3, ease, delay: 0.4 }}
          >
            <motion.img
              src="/assets/services/instalacao.jpg"
              alt="Técnico instalando módulos fotovoltaicos"
              fetchPriority="high"
              decoding="async"
              className="size-full scale-110 object-cover object-[50%_30%]"
              style={reduce ? undefined : { y: imgY }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a2c]/70 via-transparent to-transparent" />
          </motion.div>

          {/* selo WhatsApp */}
          <motion.a
            href={wa ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 right-3 hidden w-44 rounded-md sm:block bg-[#0b1a2c]/90 p-4 text-left ring-1 ring-white/10 backdrop-blur-md transition hover:ring-sol/60 sm:w-52 lg:top-8 lg:-right-8"
            initial={reduce ? false : { opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease, delay: 1.1 }}
          >
            <Zap className="size-5 fill-sol text-sol" aria-hidden />
            <span className="mt-3 block text-[0.7rem] font-medium tracking-[0.2em] text-white/70 uppercase">Atendimento</span>
            <span className="block font-display text-[1.7rem] leading-none font-bold text-sol uppercase sm:text-[2rem]">Via WhatsApp</span>
            <span className="mt-2 flex items-center gap-1.5 text-xs text-white/85">
              <WhatsAppIcon className="size-3.5 text-[#25d366]" />
              {site.contact.whatsappDisplay}
            </span>
          </motion.a>

          {/* selo projeto */}
          <motion.div
            className="absolute bottom-3 left-3 flex items-center gap-3 rounded-md bg-white p-3 pr-5 text-noite shadow-xl lg:bottom-10 lg:-left-10"
            initial={reduce ? false : { opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease, delay: 1.25 }}
          >
            <span className="grid size-10 place-items-center rounded-md bg-sol text-noite" aria-hidden>
              <Sun className="size-5" strokeWidth={2} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">Projeto e homologação</span>
              <span className="block text-xs text-noite/60">junto à concessionária</span>
            </span>
          </motion.div>
        </div>
      </div>

      {/* faixa de destaques */}
      <motion.div {...surge(1.3)} className="relative border-t border-white/10 bg-[#0b1a2c]">
        <ul className="container-site grid grid-cols-2 lg:grid-cols-4">
          {destaques.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className={`flex items-center gap-3 py-5 sm:gap-4 sm:py-7 ${i % 2 ? 'pl-4 sm:pl-6' : 'pr-2'} ${i > 0 ? 'lg:pl-8' : ''} ${i % 2 ? 'border-l border-white/10' : ''} ${i === 2 ? 'border-t border-white/10 lg:border-t-0 lg:border-l' : ''} ${i === 3 ? 'border-t border-white/10 lg:border-t-0' : ''}`}
            >
              <Icon className="size-7 shrink-0 text-sol sm:size-8" strokeWidth={1.5} aria-hidden />
              <span className="min-w-0 leading-tight">
                <span className="block text-[0.78rem] font-semibold tracking-wide uppercase sm:text-sm">{title}</span>
                <span className="mt-0.5 block text-xs text-white/60 sm:text-[0.85rem]">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
