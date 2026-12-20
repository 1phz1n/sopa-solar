import { cities } from '../../data/content'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Raio } from '../ui/Decor'
import { Reveal } from '../ui/Reveal'

/** Área de atendimento: toda a Paraíba. */
export function Coverage() {
  const row = [...cities, ...cities]
  return (
    <section aria-labelledby="cobertura-titulo" className="relative overflow-hidden bg-sol pt-20 text-noite sm:pt-24">
      <div className="container-site grid gap-8 lg:grid-cols-2 lg:items-end">
        <Reveal>
          <div className="relative inline-block">
            <h2 id="cobertura-titulo" className="h-section texto-3d -rotate-[1.5deg] bg-noite px-5 pt-2 pb-3 text-white sm:px-7 sm:pt-3 sm:pb-4">
              Toda a Paraíba
            </h2>
            <Raio className="absolute -top-6 -right-5 size-12 rotate-12 text-white sm:-right-7 sm:size-14" />
          </div>
          <p className="mt-6 font-display text-[1.7rem] leading-tight sm:text-[2.1rem]">Da capital ao sertão.</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:justify-self-end">
          <p className="max-w-md text-lg leading-relaxed text-noite/85">
            Levamos nossa equipe até o seu sistema. Fale com a gente e agende o atendimento na sua cidade.
          </p>
          <Button variant="noite" size="lg" className="mt-6" onClick={() => requestContact()}>
            Agendar atendimento
          </Button>
        </Reveal>
      </div>

      <div className="mt-16 bg-noite py-5 text-white" aria-label="Algumas cidades atendidas">
        <ul className="flex w-max animate-[marquee_60s_linear_infinite] items-center gap-8 pr-8 motion-reduce:animate-none">
          {row.map((c, i) => (
            <li key={i} aria-hidden={i >= cities.length} className="flex items-center gap-8 font-display text-3xl whitespace-nowrap sm:text-4xl">
              {c}
              <Raio className="size-6 text-sol" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
