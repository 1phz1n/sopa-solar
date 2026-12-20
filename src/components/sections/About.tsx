import { ClipboardList, MapPin, ShieldCheck, Wrench } from 'lucide-react'
import { images } from '../../data/assets'
import { Estrela, Pontos, Titulo } from '../ui/Decor'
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
    <section id="sobre" aria-labelledby="sobre-titulo" className="fundo-grade-escuro relative overflow-hidden py-24 text-white sm:py-32">
      <div className="container-site grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal y={50} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <Pontos className="absolute -top-8 -left-4 size-[66px] text-white/25" />
          <div className="relative -rotate-2 border-[8px] border-white bg-white shadow-[12px_12px_0_#ff7a00]">
            <MediaSlot slot={{ ...images.about, ratio: '4:3' }} sizes="(min-width:1024px) 45vw, 100vw" />
          </div>
          <Estrela contorno className="absolute -right-6 -bottom-12 size-28 text-sol sm:-right-10 sm:size-36" />
        </Reveal>

        <div>
          <Reveal>
            <Titulo id="sobre-titulo" claro texto="Quem somos" sub="Especialistas em cuidar do seu sistema solar." />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              A Sopa Solar presta serviços técnicos para sistemas de energia solar fotovoltaica. Atendemos em toda a Paraíba, tanto quem
              já tem um sistema instalado quanto quem precisa de uma instalação com projeto e homologação.
            </p>
            <p className="mt-4 leading-relaxed text-white/65">
              Nosso trabalho é cuidar da estrutura que você já possui: relocar, manter, fazer o padrão e adequar, para que o seu sistema
              funcione com segurança e gere a energia esperada.
            </p>
          </Reveal>
        </div>
      </div>

      <ul className="container-site mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 0.07} className="rounded-md border border-white/15 bg-noite p-6">
            <span className="grid size-12 place-items-center rounded-md bg-sol text-noite">
              <p.icon className="size-6" aria-hidden />
            </span>
            <h3 className="mt-5 font-display text-3xl">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/65">{p.text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
