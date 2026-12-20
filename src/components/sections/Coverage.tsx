import { MapPin } from 'lucide-react'
import { cities } from '../../data/content'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Onda } from '../ui/Decor'
import { Reveal } from '../ui/Reveal'

/** Área de atendimento: toda a Paraíba. */
export function Coverage() {
  const row = [...cities, ...cities]
  return (
    <section aria-labelledby="cobertura-titulo" className="relative isolate overflow-hidden bg-sol pt-16 pb-36 text-white sm:pt-20 sm:pb-44">
      <svg aria-hidden viewBox="0 0 1440 600" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-10 size-full">
        <path d="M-20 520 C 400 380, 900 600, 1460 300" fill="none" stroke="white" strokeOpacity="0.35" strokeWidth="2" />
      </svg>
      <div className="container-site grid gap-8 lg:grid-cols-2 lg:items-end">
        <Reveal>
          <p className="font-display text-lg font-semibold text-noite sm:text-xl">Onde atendemos</p>
          <h2 id="cobertura-titulo" className="h-section mt-2 max-w-[13ch]">
            Atendemos em <span className="text-noite">toda a Paraíba.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:justify-self-end">
          <p className="max-w-md text-lg leading-relaxed text-white/90">
            Da capital ao sertão, levamos nossa equipe até o seu sistema. Fale com a gente e agende o atendimento na sua cidade.
          </p>
          <Button variant="mar" size="lg" className="mt-6" onClick={() => requestContact()}>
            Agendar atendimento
          </Button>
        </Reveal>
      </div>

      <div className="mt-14 -rotate-1 bg-white py-5 shadow-[0_20px_40px_-20px_rgba(120,50,0,0.5)]" aria-label="Algumas cidades atendidas">
        <ul className="flex w-max animate-[marquee_60s_linear_infinite] gap-10 pr-10 motion-reduce:animate-none">
          {row.map((c, i) => (
            <li key={i} aria-hidden={i >= cities.length} className="flex items-center gap-3 font-display text-2xl font-extrabold whitespace-nowrap text-noite sm:text-3xl">
              <span className="grid size-9 place-items-center rounded-full bg-mar text-white">
                <MapPin className="size-4" aria-hidden />
              </span>
              {c}
            </li>
          ))}
        </ul>
      </div>
      <Onda cor="#ffffff" />
    </section>
  )
}
