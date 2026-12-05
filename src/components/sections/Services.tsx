import { motion, useReducedMotion } from 'motion/react'
import { services, type Service } from '../../data/content'
import { requestService } from '../../lib/events'
import { Button } from '../ui/Button'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal, SplitText } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1] as const

export function Services() {
  const [first, second, third, fourth, fifth] = services
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="relative bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-site">
        <header className="grid gap-8 border-b border-noite/10 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SplitText id="servicos-titulo" text="Soluções técnicas para cada necessidade." className="h-section max-w-[15ch] text-balance" highlight={[3, 4]} highlightClass="text-sol-600" />
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-tinta">
              Cinco frentes de atuação, todas voltadas à execução técnica em sistemas fotovoltaicos. Para quem já tem um
              sistema instalado ou precisa de uma instalação com projeto.
            </p>
          </Reveal>
        </header>

        {/* 01: destaque horizontal */}
        <Feature service={first} />

        {/* 02 e 03: composição assimétrica */}
        <div className="grid gap-16 border-t border-noite/10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10">
          <Stacked service={second} className="lg:col-span-5" />
          <Stacked service={third} className="lg:col-span-6 lg:col-start-7 lg:pt-40" />
        </div>

        {/* 04: imagem à direita, texto à esquerda */}
        <Split service={fourth} />

        {/* 05: destaque horizontal invertido */}
        <Feature service={fifth} reverse />
      </div>
    </section>
  )
}

function Number({ n }: { n: string }) {
  return (
    <span className="font-display text-2xl font-bold text-sol-600 tabular-nums" aria-hidden>
      {n}
    </span>
  )
}

function Body({ service, large }: { service: Service; large?: boolean }) {
  return (
    <>
      <Number n={service.number} />
      <h3 className={`h-card mt-3 text-balance uppercase ${large ? 'text-4xl leading-[1.02] sm:text-5xl' : 'text-3xl leading-[1.05] sm:text-4xl'}`}>
        {service.title}
      </h3>
      <p className="mt-5 max-w-lg leading-relaxed text-tinta">{service.description}</p>
      <Button variant="ghost-dark" className="mt-8" onClick={() => requestService(service.id)} aria-label={`Solicitar atendimento: ${service.title}`}>
        Solicitar atendimento
      </Button>
    </>
  )
}

function ClipImage({ service, className = '' }: { service: Service; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: 'inset(12% 12% 12% 12% round 2rem)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 1.5rem)', opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ duration: 1.3, ease }}
    >
      <MediaSlot slot={service.image} hoverZoom parallax={4} className="rounded-3xl" sizes="(min-width:1024px) 60vw, 100vw" />
    </motion.div>
  )
}

function Feature({ service, reverse }: { service: Service; reverse?: boolean }) {
  return (
    <article id={`servico-${service.id}`} className="grid gap-10 border-t border-noite/10 py-16 first-of-type:border-t-0 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-10">
      <ClipImage service={service} className={`lg:col-span-7 ${reverse ? 'lg:order-2 lg:col-start-6' : ''}`} />
      <Reveal className={`lg:col-span-4 ${reverse ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'}`}>
        <Body service={service} large />
      </Reveal>
    </article>
  )
}

function Stacked({ service, className = '' }: { service: Service; className?: string }) {
  return (
    <article id={`servico-${service.id}`} className={className}>
      <ClipImage service={service} />
      <Reveal className="mt-10">
        <Body service={service} />
      </Reveal>
    </article>
  )
}

function Split({ service }: { service: Service }) {
  return (
    <article id={`servico-${service.id}`} className="grid gap-10 border-t border-noite/10 py-16 sm:py-20 lg:grid-cols-12 lg:items-end lg:gap-10">
      <Reveal className="lg:col-span-5 lg:pb-10">
        <p className="mb-6 hidden font-display text-[10rem] leading-none font-extrabold text-areia-300 lg:block" aria-hidden>
          {service.number}
        </p>
        <Body service={service} large />
      </Reveal>
      <ClipImage service={service} className="lg:col-span-5 lg:col-start-8" />
    </article>
  )
}
