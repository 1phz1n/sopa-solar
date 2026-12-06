import { images } from '../../data/assets'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal, SplitText } from '../ui/Reveal'

const pillars = [
  { title: 'Especialistas', text: 'Atendimento dedicado exclusivamente a serviços em sistemas fotovoltaicos.' },
  { title: 'Técnica', text: 'Cada serviço é planejado conforme as condições da instalação.' },
  { title: 'Organização', text: 'Instalações organizadas, componentes identificados e cabeamento adequado.' },
  { title: 'Toda a PB', text: 'Atendimento em todo o estado da Paraíba, da capital ao sertão.' },
]

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo">
      <div className="bg-white pt-24 pb-20 sm:pt-32 sm:pb-28">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <SplitText
              id="sobre-titulo"
              text="Especialistas em cuidar do seu sistema solar."
              highlight={[4, 5, 6]}
              highlightClass="text-sol-600"
              className="h-section max-w-[15ch] text-balance"
            />
            <div className="space-y-5 text-lg leading-relaxed text-tinta lg:pt-2">
              <Reveal delay={0.1}>
                <p>
                  A Sopa Solar presta serviços técnicos para sistemas de energia solar fotovoltaica. Atendemos em toda a Paraíba, tanto
                  quem já tem um sistema instalado quanto quem precisa de uma instalação com projeto e homologação.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  Nosso trabalho é cuidar da estrutura que você já possui: relocar, manter, fazer o padrão e adequar, para que o seu sistema
                  funcione com segurança e gere a energia esperada.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal y={60} className="mt-14 sm:mt-20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[21/9]">
              <MediaSlot slot={images.about} fill parallax={8} className="absolute! inset-0" sizes="100vw" />
            </div>
          </Reveal>
        </div>
      </div>

      <div className="bg-noite text-white">
        <ul className="container-site grid sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 0.08}
              className="border-white/15 py-10 sm:px-6 sm:py-14 xl:px-8 lg:border-l lg:first:border-l-0 lg:first:pl-0 max-sm:border-b max-sm:last:border-b-0"
            >
              <h3 className="font-display text-4xl font-bold uppercase">{p.title}</h3>
              <p className="mt-3 max-w-[26ch] leading-relaxed text-white/70">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
