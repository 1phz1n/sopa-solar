import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { images } from "../../data/assets";
import { site, whatsappLink } from "../../data/site";
import { Button } from "../ui/Button";
import { MediaSlot } from "../ui/MediaSlot";
import { Reveal, SplitText } from "../ui/Reveal";

export function Contact() {
  const [missing, setMissing] = useState(false);
  const link = whatsappLink(
    "Olá, Sopa Solar! Gostaria de solicitar um atendimento para o meu sistema solar.",
  );

  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="relative isolate overflow-hidden bg-noite py-24 text-white sm:py-32"
    >
      <MediaSlot
        slot={images.contact}
        tone="dark"
        fill
        parallax={10}
        className="absolute! inset-0 -z-20"
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-10 bg-noite/85" />
      <div className="container-site text-center">
        <SplitText
          id="contato-titulo"
          text="Precisa de um serviço no seu sistema solar?"
          highlight={[5, 6, 7]}
          className="h-section mx-auto max-w-[16ch] text-balance"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-md text-lg text-white/80">
            Fale com a gente e conte o que você precisa.
          </p>
          <Button
            size="lg"
            className="mt-9"
            href={link ?? undefined}
            onClick={link ? undefined : () => setMissing(true)}
            icon={<MessageCircle className="size-[1.05rem]" />}
          >
            Falar no WhatsApp
          </Button>
          {site.contact.whatsappDisplay && (
            <p className="mt-4 text-white/70">{site.contact.whatsappDisplay}</p>
          )}
          {missing && (
            <p role="status" className="mt-4 text-sm text-white/60">
              Número de WhatsApp ainda não configurado (src/data/site.ts).
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
