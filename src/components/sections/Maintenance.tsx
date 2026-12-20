import { Check } from 'lucide-react'
import { images } from '../../data/assets'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Estrela, Raio, Titulo } from '../ui/Decor'
import { Reveal } from '../ui/Reveal'

const itens = ['Limpeza dos módulos', 'Revisão das conexões', 'Inspeção elétrica', 'Manutenção preventiva e corretiva']

export function Maintenance() {
  return (
    <section aria-labelledby="manutencao-titulo" className="fundo-grade relative overflow-hidden py-24 sm:py-32">
      <div className="container-site grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal y={50} className="relative mx-auto aspect-square w-full max-w-[32rem]">
          <div aria-hidden className="absolute top-[8%] right-0 size-[72%] rounded-full border-[2.2rem] border-sol sm:border-[2.8rem]" />
          <div className="absolute top-0 left-0 size-[80%] overflow-hidden rounded-full border-[6px] border-papel bg-noite">
            <img src={images.maintenance.src} alt={images.maintenance.alt} loading="lazy" decoding="async" className="size-full object-cover" />
          </div>
          <Estrela className="absolute right-[4%] bottom-[2%] size-[30%] text-noite">
            <span className="block text-center font-display text-[clamp(1rem,3.2vw,1.6rem)] leading-none text-white">
              Em
              <br />
              dia
            </span>
          </Estrela>
          <Raio contorno className="absolute bottom-[10%] left-[2%] size-[12%] text-noite" />
        </Reveal>

        <div>
          <Reveal>
            <Titulo id="manutencao-titulo" texto="Manutenção em dia" sub="Sistema rendendo mais." />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-tinta">
              Sujeira, desgaste de conexões e falhas elétricas reduzem a geração de energia. A manutenção periódica mantém seu sistema
              seguro e produzindo como deve.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {itens.map((t) => (
                <li key={t} className="flex items-center gap-3 font-medium text-noite">
                  <span className="grid size-7 shrink-0 place-items-center rounded-[4px] bg-noite text-sol">
                    <Check className="size-4" strokeWidth={3} aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Button variant="noite" size="lg" className="mt-10" onClick={() => requestContact('manutencao')}>
              Agendar manutenção
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
