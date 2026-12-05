import { images } from '../../data/assets'
import { maintenanceReasons } from '../../data/content'
import { requestService } from '../../lib/events'
import { Button } from '../ui/Button'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal, SplitText } from '../ui/Reveal'

/** A importância de manter o sistema com a manutenção em dia. */
export function Maintenance() {
  return (
    <section aria-labelledby="manutencao-titulo" className="relative bg-areia py-24 sm:py-32 lg:py-40">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal y={50}>
              <MediaSlot slot={images.maintenance} parallax={6} hoverZoom className="rounded-[1.75rem]" sizes="(min-width:1024px) 40vw, 100vw" />
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SplitText
            id="manutencao-titulo"
            text="Manutenção em dia, sistema rendendo mais."
            highlight={[3, 4, 5]}
            highlightClass="text-sol-600"
            className="h-section max-w-[14ch] text-balance"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-tinta">
              Um sistema fotovoltaico trabalha exposto ao tempo todos os dias. Manter a manutenção em dia é o que
              garante que ele continue gerando a energia para a qual foi projetado.
            </p>
          </Reveal>

          <ol className="mt-12 divide-y divide-noite/10 border-y border-noite/10">
            {maintenanceReasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.06} className="grid gap-3 py-7 sm:grid-cols-[4rem_1fr] sm:gap-6">
                <span className="font-display text-3xl font-extrabold text-sol-600 tabular-nums" aria-hidden>
                  0{i + 1}
                </span>
                <div>
                  <h3 className="h-card text-2xl uppercase">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-tinta">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={0.1}>
            <Button variant="noite" size="lg" className="mt-10" onClick={() => requestService('manutencao')}>
              Agendar manutenção
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
