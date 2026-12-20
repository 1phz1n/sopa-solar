import { Check } from 'lucide-react'
import { images } from '../../data/assets'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Onda, Titulo } from '../ui/Decor'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal } from '../ui/Reveal'

const itens = ['Limpeza dos módulos', 'Revisão das conexões', 'Inspeção elétrica', 'Manutenção preventiva e corretiva']

export function Maintenance() {
  return (
    <section aria-labelledby="manutencao-titulo" className="relative overflow-hidden bg-white pt-16 pb-36 sm:pt-20 sm:pb-44">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="order-2 lg:order-1">
          <Reveal>
            <Titulo id="manutencao-titulo" antes="Manutenção" texto="Manutenção em dia," destaque="sistema rendendo mais." />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-tinta">
              Sujeira, desgaste de conexões e falhas elétricas reduzem a geração de energia. A manutenção periódica mantém seu sistema
              seguro e produzindo como deve.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {itens.map((t) => (
                <li key={t} className="flex items-center gap-3 font-medium text-noite">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sol text-white">
                    <Check className="size-4" strokeWidth={3} aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Button variant="mar" size="lg" className="mt-10" onClick={() => requestContact('manutencao')}>
              Agendar manutenção
            </Button>
          </Reveal>
        </div>

        <Reveal y={50} className="relative order-1 mx-auto w-full max-w-xl lg:order-2 lg:max-w-none">
          <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-5 rotate-3 rounded-[1.75rem] bg-mar sm:translate-x-6 sm:translate-y-7" />
          <div aria-hidden className="absolute -top-6 -left-6 size-24 rounded-full bg-sol sm:-top-8 sm:-left-8 sm:size-32" />
          <div className="relative overflow-hidden rounded-[1.75rem] ring-8 ring-white">
            <MediaSlot slot={{ ...images.maintenance, ratio: '4:3' }} parallax={6} hoverZoom sizes="(min-width:1024px) 45vw, 100vw" />
          </div>
        </Reveal>
      </div>
      <Onda cor="#eef3ff" variante={2} />
    </section>
  )
}
