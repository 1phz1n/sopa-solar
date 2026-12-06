import { MapPin } from 'lucide-react'
import { cities } from '../../data/content'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Reveal, SplitText } from '../ui/Reveal'

/** Área de atendimento: toda a Paraíba. */
export function Coverage() {
  const row = [...cities, ...cities]
  return (
    <section aria-labelledby="cobertura-titulo" className="overflow-hidden bg-sol py-20 text-noite sm:py-24">
      <div className="container-site grid gap-8 lg:grid-cols-2 lg:items-end">
        <SplitText
          id="cobertura-titulo"
          text="Atendemos em toda a Paraíba."
          highlight={[3, 4]}
          highlightClass="text-white"
          className="h-section max-w-[12ch]"
        />
        <Reveal delay={0.1} className="lg:justify-self-end">
          <p className="max-w-md text-lg leading-relaxed text-noite/85">
            Da capital ao sertão, levamos nossa equipe até o seu sistema. Fale com a gente e agende o atendimento na sua cidade.
          </p>
          <Button variant="noite" size="lg" className="mt-6" onClick={() => requestContact()}>
            Agendar atendimento
          </Button>
        </Reveal>
      </div>

      <div className="mt-14 border-y border-noite/15 py-5" aria-label="Algumas cidades atendidas">
        <ul className="flex w-max animate-[marquee_60s_linear_infinite] gap-10 pr-10 motion-reduce:animate-none">
          {row.map((c, i) => (
            <li key={i} aria-hidden={i >= cities.length} className="flex items-center gap-3 font-display text-2xl font-bold whitespace-nowrap uppercase sm:text-3xl">
              <MapPin className="size-5 text-white" aria-hidden />
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
