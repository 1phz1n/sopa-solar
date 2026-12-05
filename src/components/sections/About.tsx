import { images } from '../../data/assets'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal, SplitText } from '../ui/Reveal'

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="relative bg-areia py-24 sm:py-32 lg:py-40">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-6">
          <Reveal>
            <p className="eyebrow text-tinta">Sobre nós</p>
          </Reveal>
          <SplitText
            id="sobre-titulo"
            text="Especialistas em cuidar do seu sistema solar."
            className="h-section mt-6 max-w-[16ch] text-balance"
            highlight={[4, 5, 6]}
          />

          <div className="mt-10 space-y-6 text-[1.02rem] leading-relaxed text-tinta">
            <Reveal delay={0.1}>
              <p>
                A Sopa Solar atua na prestação de <strong className="font-semibold text-noite">serviços técnicos para sistemas fotovoltaicos</strong>,
                oferecendo soluções em instalação, relocação, manutenção e padronização.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Nosso trabalho é cuidar da estrutura que você já possui e executar os serviços necessários para que seu
                sistema esteja adequado às suas necessidades.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-areia-300 text-sm">
              <div className="bg-areia p-5">
                <dt className="text-xs tracking-wider text-tinta/70 uppercase">O que fazemos</dt>
                <dd className="mt-2 font-medium">Serviços técnicos em sistemas fotovoltaicos</dd>
              </div>
              <div className="bg-areia p-5">
                <dt className="text-xs tracking-wider text-tinta/70 uppercase">O que não fazemos</dt>
                <dd className="mt-2 font-medium">Venda de placas, kits ou inversores</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <Reveal y={60}>
            <MediaSlot slot={images.about} parallax={6} className="rounded-[1.75rem]" sizes="(min-width:1024px) 45vw, 100vw" />
          </Reveal>
          <Reveal y={60} delay={0.15} className="relative -mt-24 ml-auto w-2/3 sm:-mt-32 lg:-mr-10 lg:w-3/5">
            <MediaSlot slot={images.aboutDetail} className="rounded-2xl ring-8 ring-areia" sizes="30vw" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
