import { MessageCircle, Send } from 'lucide-react'
import { useCallback, useEffect, useId, useState, type FormEvent } from 'react'
import { images } from '../../data/assets'
import { services, type ServiceId } from '../../data/content'
import { site, whatsappLink } from '../../data/site'
import { onServiceRequest } from '../../lib/contact'
import { submitLead } from '../../lib/leads'
import { formatPhone } from '../../lib/phone'
import { Button } from '../ui/Button'
import { MediaSlot } from '../ui/MediaSlot'
import { SuccessModal } from '../ui/SuccessModal'
import { Reveal, SplitText } from '../ui/Reveal'

const field =
  'w-full rounded-xl border-0 bg-white/[0.07] px-4 py-3.5 text-white ring-1 ring-white/15 transition placeholder:text-white/40 ring-inset focus:bg-white/[0.1] focus:ring-2 focus:ring-sol focus:outline-none'

type Status = 'idle' | 'sending' | 'crm' | 'whatsapp' | 'indisponivel' | 'erro' | 'telefone'

const messages: Partial<Record<Status, string>> = {
  whatsapp: 'Mensagem preparada no WhatsApp. É só confirmar o envio.',
  indisponivel: 'O envio do formulário ainda não está ativo. Configure o CRM ou o WhatsApp em src/data/site.ts.',
  erro: 'Não foi possível enviar agora. Tente novamente em instantes.',
  telefone: 'Informe um telefone com DDD, por exemplo (83) 99999-9999.',
}

export function Contact() {
  const uid = useId()
  const [service, setService] = useState<ServiceId | ''>('')
  const [status, setStatus] = useState<Status>('idle')
  const [phone, setPhone] = useState('')
  const [sentName, setSentName] = useState('')
  const closeModal = useCallback(() => setStatus('idle'), [])

  useEffect(() => onServiceRequest((s) => s && setService(s)), [])

  const directLink = whatsappLink('Olá, Sopa Solar! Gostaria de falar com um especialista sobre o meu sistema solar.')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const chosen = services.find((s) => s.id === data.get('servico'))
    if (phone.replace(/\D/g, '').length < 10) {
      form.querySelector<HTMLInputElement>('input[name=telefone]')?.focus()
      setStatus('telefone')
      return
    }
    setStatus('sending')
    try {
      const result = await submitLead({
        nome: String(data.get('nome') ?? '').trim(),
        telefone: String(data.get('telefone') ?? '').trim(),
        cidade: String(data.get('cidade') ?? '').trim(),
        servico: chosen?.title ?? 'Ainda não sei / preciso de orientação',
        mensagem: String(data.get('mensagem') ?? '').trim(),
        origem: 'site',
        criadoEm: new Date().toISOString(),
      })
      if (result === 'crm') {
        setSentName(String(data.get('nome') ?? '').trim().split(' ')[0])
        form.reset()
        setPhone('')
        setService('')
      }
      setStatus(result)
    } catch {
      setStatus('erro')
    }
  }

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="relative isolate overflow-hidden bg-noite py-24 text-white sm:py-32 lg:py-40">
      <MediaSlot slot={images.contact} tone="dark" fill parallax={10} className="absolute! inset-0 -z-20" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-noite/90" />

      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SplitText
            id="contato-titulo"
            text="Precisa de um serviço no seu sistema solar?"
            highlight={[5, 6, 7]}
            className="h-section max-w-[14ch] text-balance"
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/75">
              Conte para nós o que você precisa. Nossa equipe poderá entender sua necessidade e orientar os próximos passos.
            </p>
          </Reveal>
          {directLink && (
            <Reveal delay={0.25}>
              <div className="mt-10">
                <Button size="lg" variant="ghost-light" href={directLink} icon={<MessageCircle className="size-[1.05rem]" />}>
                  Falar no WhatsApp
                </Button>
                {site.contact.whatsappDisplay && <p className="mt-4 text-sm text-white/60">{site.contact.whatsappDisplay}</p>}
              </div>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={submit} className="rounded-[1.75rem] bg-noite/80 p-6 ring-1 ring-white/10 backdrop-blur sm:p-10" aria-describedby={`${uid}-status`}>
            <h3 className="h-card text-2xl uppercase">Solicite seu atendimento</h3>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">Nome</span>
                <input required name="nome" autoComplete="name" className={field} placeholder="Seu nome" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">Telefone / WhatsApp</span>
                <input
                  required
                  name="telefone"
                  type="tel"
                  autoComplete="tel-national"
                  inputMode="numeric"
                  maxLength={15}
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhone(e.target.value))
                    if (status === 'telefone') setStatus('idle')
                  }}
                  aria-invalid={status === 'telefone'}
                  className={field}
                  placeholder="(83) 99999-9999"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">Cidade</span>
                <input required name="cidade" autoComplete="address-level2" className={field} placeholder="Onde está o sistema" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">Serviço</span>
                <select
                  name="servico"
                  value={service}
                  onChange={(e) => setService(e.target.value as ServiceId)}
                  className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 fill=%22none%22 stroke=%22%23FF7A00%22 stroke-width=%222%22><path d=%22M2 4l4 4 4-4%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}
                >
                  <option value="" className="text-noite">
                    Preciso de orientação
                  </option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id} className="text-noite">
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm text-white/70">Conte o que você precisa</span>
                <textarea
                  name="mensagem"
                  rows={4}
                  className={`${field} resize-none`}
                  placeholder="Ex.: preciso mudar as placas de lugar por causa de uma reforma no telhado"
                />
              </label>
            </div>
            <Button type="submit" size="lg" className="mt-8 w-full" disabled={status === 'sending'} icon={<Send className="size-[1.05rem]" />}>
              {status === 'sending' ? 'Enviando...' : 'Enviar solicitação'}
            </Button>
            <p id={`${uid}-status`} role="status" aria-live="polite" className="mt-4 min-h-5 text-center text-sm text-white/70">
              {messages[status]}
            </p>
          </form>
        </Reveal>
      </div>
      <SuccessModal open={status === 'crm'} name={sentName} onClose={closeModal} />
    </section>
  )
}
