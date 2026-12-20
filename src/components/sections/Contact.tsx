import { useCallback, useEffect, useId, useState, type FormEvent } from 'react'
import { services, type ServiceId } from '../../data/content'
import { site, whatsappLink } from '../../data/site'
import { onServiceRequest } from '../../lib/contact'
import { submitLead } from '../../lib/leads'
import { formatPhone } from '../../lib/phone'
import { Button } from '../ui/Button'
import { SuccessModal } from '../ui/SuccessModal'
import { Onda, Titulo } from '../ui/Decor'
import { Reveal } from '../ui/Reveal'

const field =
  'w-full rounded-md border-0 bg-mar-50 px-4 py-3.5 text-noite ring-1 ring-mar/10 transition placeholder:text-tinta/50 ring-inset focus:bg-white focus:ring-2 focus:ring-mar focus:outline-none'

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
    <section id="contato" aria-labelledby="contato-titulo" className="relative isolate overflow-hidden bg-mar pt-16 pb-36 text-white sm:pt-20 sm:pb-44">
      <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-10 size-full">
        <path d="M1440 900 H 0 V 760 C 260 700, 420 820, 700 700 C 980 580, 1160 420, 1440 380 Z" fill="#ff7a00" />
        <path d="M0 720 C 260 660, 420 780, 700 660 C 980 540, 1160 380, 1460 330" fill="none" stroke="white" strokeOpacity="0.55" strokeWidth="2" />
      </svg>

      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <Titulo id="contato-titulo" claro antes="Contato" texto="Precisa de um serviço no seu" destaque="sistema solar?" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/85">
              Conte para nós o que você precisa. Nossa equipe poderá entender sua necessidade e orientar os próximos passos.
            </p>
          </Reveal>
          {directLink && (
            <Reveal delay={0.25}>
              <div className="mt-10">
                <Button size="lg" variant="ghost-light" href={directLink} icon={false}>
                  Falar no WhatsApp
                </Button>
                {site.contact.whatsappDisplay && <p className="mt-4 text-sm text-white/75">{site.contact.whatsappDisplay}</p>}
              </div>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={submit} className="rounded-2xl bg-white p-6 text-noite shadow-[0_40px_80px_-40px_rgba(8,20,70,0.7)] sm:p-10" aria-describedby={`${uid}-status`}>
            <h3 className="font-display text-2xl font-bold">Solicite seu <span className="text-sol">atendimento</span></h3>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-tinta">Nome</span>
                <input required name="nome" autoComplete="name" className={field} placeholder="Seu nome" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-tinta">Telefone / WhatsApp</span>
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
                <span className="mb-2 block text-sm font-medium text-tinta">Cidade</span>
                <input required name="cidade" autoComplete="address-level2" className={field} placeholder="Onde está o sistema" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-tinta">Serviço</span>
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
                <span className="mb-2 block text-sm font-medium text-tinta">Conte o que você precisa</span>
                <textarea
                  name="mensagem"
                  rows={4}
                  className={`${field} resize-none`}
                  placeholder="Ex.: preciso mudar as placas de lugar por causa de uma reforma no telhado"
                />
              </label>
            </div>
            <Button type="submit" size="lg" className="mt-8 w-full" disabled={status === 'sending'} icon={false}>
              {status === 'sending' ? 'Enviando...' : 'Enviar solicitação'}
            </Button>
            <p id={`${uid}-status`} role="status" aria-live="polite" className="mt-4 min-h-5 text-center text-sm text-tinta">
              {messages[status]}
            </p>
          </form>
        </Reveal>
      </div>
      <Onda cor="#0d2466" />
      <SuccessModal open={status === 'crm'} name={sentName} onClose={closeModal} />
    </section>
  )
}
