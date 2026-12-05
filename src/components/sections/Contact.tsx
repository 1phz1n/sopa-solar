import { MessageCircle, Send } from 'lucide-react'
import { useEffect, useId, useState, type FormEvent } from 'react'
import { services, type ServiceId } from '../../data/content'
import { site, whatsappLink } from '../../data/site'
import { onServiceRequest } from '../../lib/events'
import { images } from '../../data/assets'
import { Button } from '../ui/Button'
import { MediaSlot } from '../ui/MediaSlot'
import { Reveal, SplitText } from '../ui/Reveal'

const field =
  'w-full rounded-xl border-0 bg-areia/[0.06] px-4 py-3.5 text-areia ring-1 ring-areia/15 transition placeholder:text-areia/35 ring-inset focus:bg-areia/[0.09] focus:ring-2 focus:ring-sol focus:outline-none'

export function Contact() {
  const uid = useId()
  const [service, setService] = useState<ServiceId | ''>('')
  const [status, setStatus] = useState<'idle' | 'sent' | 'unconfigured'>('idle')

  useEffect(() => onServiceRequest((s) => s && setService(s)), [])

  const directLink = whatsappLink('Olá, Sopa Solar! Gostaria de falar com um especialista sobre o meu sistema solar.')

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const chosen = services.find((s) => s.id === data.get('servico'))
    const lines = [
      'Olá, Sopa Solar! Gostaria de solicitar um atendimento.',
      '',
      `*Nome:* ${data.get('nome')}`,
      `*Cidade:* ${data.get('cidade')}`,
      `*Serviço:* ${chosen?.title ?? 'Ainda não sei / preciso de orientação'}`,
      data.get('mensagem') ? `*Mensagem:* ${data.get('mensagem')}` : '',
    ].filter(Boolean)
    const url = whatsappLink(lines.join('\n'))
    if (!url) {
      setStatus('unconfigured')
      return
    }
    window.open(url, '_blank', 'noopener,noreferrer')
    setStatus('sent')
  }

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="relative isolate overflow-hidden bg-noite py-24 text-areia sm:py-32 lg:py-40">
      <MediaSlot slot={images.contact} tone="dark" fill parallax={8} className="absolute! inset-0 -z-20" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-noite/90" />
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SplitText id="contato-titulo" text="Precisa de um serviço no seu sistema solar?" className="h-section max-w-[14ch] text-balance" highlight={[5, 6, 7]} highlightClass="text-sun" />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-areia/70">
              Conte para nós o que você precisa. Nossa equipe poderá entender sua necessidade e orientar os próximos
              passos.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10">
              <Button size="lg" href={directLink ?? undefined} onClick={directLink ? undefined : () => setStatus('unconfigured')} icon={<MessageCircle className="size-[1.05rem]" />}>
                Falar com um especialista
              </Button>
              {site.contact.whatsappDisplay && <p className="mt-4 text-sm text-areia/50">WhatsApp {site.contact.whatsappDisplay}</p>}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={submit} className="rounded-[1.75rem] bg-noite/80 p-6 ring-1 ring-areia/10 backdrop-blur sm:p-10" aria-describedby={`${uid}-hint`}>
            <h3 className="h-card text-2xl uppercase">Solicite seu atendimento</h3>
            <p id={`${uid}-hint`} className="mt-2 text-sm text-areia/55">
              Ao enviar, abriremos o WhatsApp com sua mensagem pronta.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-areia/70">Nome</span>
                <input required name="nome" autoComplete="name" className={field} placeholder="Seu nome" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-areia/70">Cidade</span>
                <input required name="cidade" autoComplete="address-level2" className={field} placeholder="Onde está o sistema" />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm text-areia/70">Serviço</span>
                <select name="servico" value={service} onChange={(e) => setService(e.target.value as ServiceId)} className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 fill=%22none%22 stroke=%22%23FF7A00%22 stroke-width=%222%22><path d=%22M2 4l4 4 4-4%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
                  <option value="" className="text-noite">Ainda não sei / preciso de orientação</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id} className="text-noite">
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm text-areia/70">Conte o que você precisa</span>
                <textarea name="mensagem" rows={4} className={`${field} resize-none`} placeholder="Ex.: preciso mudar as placas de lugar por causa de uma reforma no telhado" />
              </label>
            </div>
            <Button type="submit" size="lg" className="mt-8 w-full" icon={<Send className="size-[1.05rem]" />}>
              Enviar pelo WhatsApp
            </Button>
            <p role="status" aria-live="polite" className="mt-4 min-h-5 text-center text-sm text-areia/60">
              {status === 'sent' && 'Mensagem preparada no WhatsApp. É só confirmar o envio.'}
              {status === 'unconfigured' && 'O número de WhatsApp ainda não foi configurado (src/data/site.ts).'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
