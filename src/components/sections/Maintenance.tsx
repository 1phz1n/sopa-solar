import { images } from "../../data/assets";
import { requestContact } from "../../lib/contact";
import { Button } from "../ui/Button";
import { MediaSlot } from "../ui/MediaSlot";
import { Reveal, SplitText } from "../ui/Reveal";

export function Maintenance() {
  return (
    <section
      aria-labelledby="manutencao-titulo"
      className="bg-areia py-20 sm:py-28"
    >
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal y={50}>
          <MediaSlot
            slot={{ ...images.maintenance, ratio: "4:3" }}
            parallax={6}
            hoverZoom
            className="rounded-2xl"
            sizes="(min-width:1024px) 45vw, 100vw"
          />
        </Reveal>
        <div>
          <SplitText
            id="manutencao-titulo"
            text="Manutenção em dia, sistema rendendo mais."
            highlight={[3, 4, 5]}
            highlightClass="text-sol-600"
            className="h-section max-w-[14ch] text-balance"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-tinta">
              Sujeira, desgaste de conexões e falhas elétricas reduzem a geração
              de energia. A manutenção periódica mantém seu sistema seguro e
              produzindo como deve.
            </p>
            <Button
              variant="noite"
              size="lg"
              className="mt-8"
              onClick={() => requestContact("manutenção do sistema solar")}
            >
              Agendar manutenção
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
