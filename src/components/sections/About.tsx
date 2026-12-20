import { ClipboardList, MapPin, ShieldCheck, Wrench } from 'lucide-react'
import { images } from '../../data/assets'
import { IconeCirculo, Titulo } from '../ui/Decor'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal } from '../ui/Reveal'

const pillars = [
  { icon: ShieldCheck, title: 'Especialistas', text: 'Atendimento dedicado exclusivamente a serviços em sistemas fotovoltaicos.' },
  { icon: Wrench, title: 'Técnica', text: 'Cada serviço é planejado conforme as condições da instalação.' },
  { icon: ClipboardList, title: 'Organização', text: 'Instalações organizadas, componentes identificados e cabeamento adequado.' },
  { icon: MapPin, title: 'Toda a PB', text: 'Atendimento em todo o estado da Paraíba, da capital ao sertão.' },
]

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="relative overflow-hidden bg-white pt-12 pb-24 sm:pt-16 sm:pb-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal y={50} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div aria-hidden className="absolute -top-6 -left-6 h-2/3 w-2/3 rounded-[2rem] bg-sol sm:-top-8 sm:-left-8" />
          <div aria-hidden className="absolute -right-6 -bottom-8 size-32 rounded-full bg-mar sm:-right-10 sm:-bottom-12 sm:size-44" />
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[1.75rem] ring-8 ring-white">
            <MediaSlot slot={images.about} fill parallax={6} className="absolute! inset-0" sizes="(min-width:1024px) 45vw, 100vw" />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Titulo id="sobre-titulo" antes="Quem somos" texto="Especialistas em cuidar do seu" destaque="sistema solar." />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-tinta">
              A Sopa Solar presta serviços técnicos para sistemas de energia solar fotovoltaica. Atendemos em toda a Paraíba, tanto quem
              já tem um sistema instalado quanto quem precisa de uma instalação com projeto e homologação.
            </p>
            <p className="mt-4 leading-relaxed text-tinta">
              Nosso trabalho é cuidar da estrutura que você já possui: relocar, manter, fazer o padrão e adequar, para que o seu sistema
              funcione com segurança e gere a energia esperada.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.1 + i * 0.07} className="flex gap-4">
                <IconeCirculo tom={i % 2 ? 'sol' : 'mar'}>
                  <p.icon className="size-6" aria-hidden />
                </IconeCirculo>
                <div>
                  <h3 className="font-display text-lg font-bold text-noite">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-tinta">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
