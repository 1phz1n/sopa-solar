import { useCallback, useEffect, useId, useState, type FormEvent } from 'react'
import { services, type ServiceId } from '../../data/content'
import { site, whatsappLink } from '../../data/site'
import { onServiceRequest } from '../../lib/contact'
import { submitLead } from '../../lib/leads'
import { formatPhone } from '../../lib/phone'
import { Button } from '../ui/Button'
import { SuccessModal } from '../ui/SuccessModal'
import { Estrela, Titulo } from '../ui/Decor'
import { Reveal } from '../ui/Reveal'

const field =
  'w-full rounded-md border-2 border-noite/15 bg-papel px-4 py-3 text-noite transition placeholder:text-tinta/50 focus:border-noite focus:bg-white focus:outline-none'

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
    <section id="contato" aria-labelledby="contato-titulo" className="fundo-grade-escuro relative isolate overflow-hidden py-24 text-white sm:py-32">

      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <Titulo id="contato-titulo" claro texto="Contato" sub="Precisa de um serviço no seu sistema solar?" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/75">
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

        <Reveal delay={0.1} className="relative lg:col-span-6 lg:col-start-7">
          <Estrela contorno className="absolute -top-14 -right-6 z-10 size-28 text-sol sm:-right-12 sm:size-32" />
          <form onSubmit={submit} className="relative rounded-md border-2 border-white bg-white p-6 text-noite shadow-[10px_10px_0_#ff7a00] sm:p-10" aria-describedby={`${uid}-status`}>
            <h3 className="font-display text-[2rem] leading-tight">Solicite seu atendimento</h3>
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
            <Button type="submit" variant="noite" size="lg" className="mt-8 w-full" disabled={status === 'sending'} icon={false}>
              {status === 'sending' ? 'Enviando...' : 'Enviar solicitação'}
            </Button>
            <p id={`${uid}-status`} role="status" aria-live="polite" className="mt-4 min-h-5 text-center text-sm text-tinta">
              {messages[status]}
            </p>
          </form>
        </Reveal>
      </div>
      <SuccessModal open={status === 'crm'} name={sentName} onClose={closeModal} />
    </section>
  )
}
