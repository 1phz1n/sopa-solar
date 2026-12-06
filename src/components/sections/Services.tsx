import { services } from '../../data/content'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal } from '../ui/Reveal'

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="bg-white py-20 sm:py-28">
      <div className="container-site">
        <Reveal>
          <h2 id="servicos-titulo" className="h-section">
            Nossos serviços
          </h2>
        </Reveal>

        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-12">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 0.08} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <MediaSlot slot={s.image} hoverZoom className="rounded-2xl" sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw" />
              <h3 className="h-card mt-5 text-2xl uppercase">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-tinta">{s.summary}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
