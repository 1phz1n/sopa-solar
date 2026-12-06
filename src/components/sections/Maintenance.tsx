import { images } from '../../data/assets'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal } from '../ui/Reveal'

export function Maintenance() {
  return (
    <section aria-labelledby="manutencao-titulo" className="bg-areia py-20 sm:py-28">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <MediaSlot slot={{ ...images.maintenance, ratio: '4:3' }} className="rounded-2xl" sizes="(min-width:1024px) 45vw, 100vw" />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 id="manutencao-titulo" className="h-section max-w-[14ch]">
            Manutenção em dia, sistema rendendo mais.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-tinta">
            Sujeira, desgaste de conexões e falhas elétricas reduzem a geração de energia. A manutenção periódica mantém
            seu sistema seguro e produzindo como deve.
          </p>
          <Button variant="noite" size="lg" className="mt-8" onClick={() => requestContact('manutenção do sistema solar')}>
            Agendar manutenção
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
