import { Check } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { cities, services, type ServiceId } from '../data/content'
import { whatsappLink } from '../data/site'
import { submitLead, type LeadResult } from '../lib/leads'
import { formatPhone } from '../lib/phone'
import { Button } from './ui/Button'
import { Estrela, Pontos, Raio } from './ui/Decor'
import { Logo } from './ui/Logo'

const ease = [0.16, 1, 0.3, 1] as const

const ETAPAS = ['Serviço', 'Detalhes', 'Contato'] as const
const TITULOS = ['O que você precisa?', 'Conte um pouco mais', 'Seus dados'] as const

type Escolha = ServiceId | 'orientacao'
const SERVICOS: { valor: Escolha; nome: string }[] = [
  ...services.map((s) => ({ valor: s.id, nome: s.short })),
  { valor: 'orientacao', nome: 'Preciso de orientação' },
]

/** Pergunta da segunda etapa, conforme o serviço escolhido. */
const DETALHES: Record<Escolha, { pergunta: string; opcoes: string[] }> = {
  relocacao: { pergunta: 'Quantas placas serão movidas?', opcoes: ['Até 10', 'De 11 a 20', 'Mais de 20', 'Não sei'] },
  instalacao: { pergunta: 'Você já tem os equipamentos?', opcoes: ['Já tenho tudo', 'Tenho uma parte', 'Ainda não tenho', 'Não sei'] },
  manutencao: { pergunta: 'O que o seu sistema precisa?', opcoes: ['Parou de gerar', 'Está gerando pouco', 'Limpeza das placas', 'Revisão preventiva'] },
  padronizacao: { pergunta: 'O que você precisa no padrão de entrada?', opcoes: ['Montar um novo', 'Trocar o atual', 'Adequar às normas', 'Não sei'] },
  adequacao: { pergunta: 'Qual é a situação da instalação?', opcoes: ['Exigência da concessionária', 'Problema na instalação', 'Quero uma avaliação', 'Não sei'] },
  orientacao: { pergunta: 'Você já tem energia solar?', opcoes: ['Sim, funcionando', 'Sim, com problema', 'Ainda não', 'Não sei'] },
}

const campo =
  'w-full rounded-md border-2 border-noite/15 bg-papel px-4 py-2 text-noite transition sm:py-2.5 placeholder:text-tinta/50 focus:border-noite focus:bg-white focus:outline-none'
const rotulo = 'mb-1 block text-sm font-medium text-tinta'

/** Página /orcamento: só o pedido de orçamento, em três etapas. */
export function Orcamento() {
  const reduce = useReducedMotion()
  const [etapa, setEtapa] = useState(0)
  const [servico, setServico] = useState<Escolha | ''>('')
  const [detalhe, setDetalhe] = useState('')
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [cidade, setCidade] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')
  const [resultado, setResultado] = useState<Exclude<LeadResult, 'indisponivel'> | null>(null)
  // Ao trocar de etapa, o leitor de tela e o teclado seguem para o novo título.
  const montada = useRef(false)
  const titulo = useCallback((h1: HTMLHeadingElement | null) => {
    if (!h1) return
    if (montada.current) h1.focus({ preventScroll: true })
    montada.current = true
    if (h1.getBoundingClientRect().top < 0) window.scrollTo({ top: 0 })
  }, [])

  useEffect(() => {
    const antes = document.title
    document.title = 'Solicite seu orçamento | Sopa Solar'
    return () => {
      document.title = antes
    }
  }, [])

  const completo = [
    !!servico,
    !!detalhe,
    nome.trim().length > 1 && telefone.replace(/\D/g, '').length >= 10 && cidade.trim().length > 1,
  ][etapa]

  async function avancar(e: FormEvent) {
    e.preventDefault()
    if (!completo || enviando || !servico) return
    if (etapa < 2) return setEtapa(etapa + 1)
    setErro('')
    setEnviando(true)
    try {
      const r = await submitLead({
        nome: nome.trim(),
        telefone,
        cidade: cidade.trim(),
        servico: services.find((s) => s.id === servico)?.title ?? 'Ainda não sei / preciso de orientação',
        mensagem: `${DETALHES[servico].pergunta} ${detalhe}.`,
        origem: 'site',
        criadoEm: new Date().toISOString(),
      })
      if (r === 'indisponivel') setErro('O envio está indisponível no momento. Tente novamente mais tarde.')
      else setResultado(r)
    } catch {
      setErro('Não foi possível enviar agora. Tente novamente em instantes.')
    } finally {
      setEnviando(false)
    }
  }

  const wa = whatsappLink('Olá, Sopa Solar! Gostaria de um orçamento.')

  return (
    <div className="fundo-grade relative isolate flex min-h-dvh flex-col overflow-hidden">
      <div aria-hidden className="absolute -top-40 -right-40 -z-10 hidden size-[30rem] rounded-full border-[3rem] border-noite md:block" />
      <Raio contorno className="absolute bottom-[12%] left-[7%] -z-10 hidden size-28 -rotate-12 text-sol lg:block" />
      <Pontos className="absolute top-[38%] left-[12%] -z-10 hidden size-[66px] text-noite/25 lg:block" />

      <header className="container-site py-3 sm:py-4">
        <Logo variant="cor" className="h-9 w-auto sm:h-11" />
      </header>

      <main className="flex flex-1 items-center justify-center px-5 pt-4 pb-5 sm:pt-5 sm:pb-8">
        <motion.div
          className="relative w-full max-w-xl"
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <Estrela className="absolute -top-9 -right-3 z-10 size-16 text-sol sm:-top-11 sm:-right-11 sm:size-24">
            <Raio className="size-7 text-white sm:size-9" />
          </Estrela>

          <div className="rounded-md border-2 border-noite bg-white px-5 py-4 shadow-[8px_8px_0_#ff7a00] sm:px-9 sm:py-6 sm:shadow-[10px_10px_0_#ff7a00]">
            {resultado ? (
              <div className="py-6 text-center">
                <span aria-hidden className="mx-auto grid size-16 place-items-center rounded-full bg-noite text-sol">
                  <Check className="size-8" strokeWidth={3} />
                </span>
                <h1 ref={titulo} tabIndex={-1} className="mt-6 font-display text-[2.2rem] leading-tight outline-none sm:text-[2.6rem]">
                  {resultado === 'crm' ? 'Pedido enviado!' : 'Falta só confirmar'}
                </h1>
                <p className="mx-auto mt-3 max-w-sm leading-relaxed text-tinta">
                  {resultado === 'crm'
                    ? 'Recebemos suas informações. Em breve nossa equipe entra em contato pelo WhatsApp.'
                    : 'Seu pedido está pronto no WhatsApp. É só tocar em enviar para falar com a nossa equipe.'}
                </p>
              </div>
            ) : (
              <form onSubmit={avancar} noValidate>
                <div className="h-1.5 overflow-hidden rounded-full bg-noite/10" aria-hidden>
                  <div className="h-full rounded-full bg-sol transition-[width] duration-700 ease-out-expo" style={{ width: `${((etapa + 1) / 3) * 100}%` }} />
                </div>
                <ol className="mt-3 flex justify-between text-[0.72rem] font-semibold tracking-[0.08em] uppercase">
                  {ETAPAS.map((n, i) => (
                    <li key={n} aria-current={i === etapa ? 'step' : undefined} className={i === etapa ? 'text-sol-600' : i < etapa ? 'text-noite' : 'text-tinta/70'}>
                      {n}
                    </li>
                  ))}
                </ol>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={etapa}
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: -24 }}
                    transition={{ duration: 0.25, ease }}
                  >
                    <div className="mt-4 text-center">
                      <h1
                        ref={titulo}
                        tabIndex={-1}
                        className="inline-block -rotate-[1.5deg] bg-noite px-4 pt-2 pb-2.5 font-display text-[1.7rem] leading-tight text-white outline-none texto-3d sm:px-6 sm:text-[2.1rem]"
                      >
                        {TITULOS[etapa]}
                      </h1>
                    </div>

                    {etapa === 0 && (
                      <Opcoes
                        nome="servico"
                        legenda="Escolha o serviço"
                        inicio
                        opcoes={SERVICOS}
                        valor={servico}
                        aoEscolher={(v) => {
                          if (v !== servico) setDetalhe('')
                          setServico(v)
                        }}
                      />
                    )}
                    {etapa === 1 && servico && (
                      <Opcoes
                        nome="detalhe"
                        legenda={DETALHES[servico].pergunta}
                        opcoes={DETALHES[servico].opcoes.map((o) => ({ valor: o, nome: o }))}
                        valor={detalhe}
                        aoEscolher={setDetalhe}
                      />
                    )}
                    {etapa === 2 && (
                      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 sm:gap-4">
                        <label className="block sm:col-span-2">
                          <span className={rotulo}>Nome completo</span>
                          <input required name="nome" autoComplete="name" maxLength={120} value={nome} onChange={(e) => setNome(e.target.value)} className={campo} placeholder="Seu nome e sobrenome" />
                        </label>
                        <label className="block">
                          <span className={rotulo}>Telefone / WhatsApp</span>
                          <input
                            required
                            name="telefone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            maxLength={15}
                            value={telefone}
                            onChange={(e) => setTelefone(formatPhone(e.target.value))}
                            className={campo}
                            placeholder="(83) 99999-9999"
                          />
                        </label>
                        <label className="block">
                          <span className={rotulo}>Cidade (Paraíba)</span>
                          <input required name="cidade" list="cidades" autoComplete="address-level2" maxLength={70} value={cidade} onChange={(e) => setCidade(e.target.value)} className={campo} placeholder="Sua cidade" />
                          <datalist id="cidades">
                            {cities.map((c) => (
                              <option key={c} value={c} />
                            ))}
                          </datalist>
                        </label>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <p className="mt-4 border-t-2 border-noite/10 pt-3 text-[0.76rem] leading-snug text-tinta">
                  Usamos seus dados só para atender este pedido, conforme a <strong className="font-semibold text-noite">LGPD</strong>.
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4">
                  <Button variant="ghost-dark" icon={false} disabled={etapa === 0 || enviando} onClick={() => setEtapa(etapa - 1)} className="max-sm:px-3 disabled:pointer-events-none disabled:opacity-40">
                    Voltar
                  </Button>
                  <Button type="submit" icon={false} disabled={!completo || enviando} className="max-sm:px-3 disabled:pointer-events-none disabled:opacity-45">
                    {etapa < 2 ? 'Continuar' : enviando ? 'Enviando...' : 'Enviar agora'}
                  </Button>
                </div>
                <p role="alert" className="text-center text-sm text-sol-600 not-empty:mt-4">
                  {erro}
                </p>
              </form>
            )}
          </div>

          {(erro || resultado) && wa && (
            <p className="mt-6 text-center text-sm text-tinta">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="font-medium text-noite underline underline-offset-4">
                Falar direto no WhatsApp
              </a>
            </p>
          )}
        </motion.div>
      </main>
    </div>
  )
}

function Opcoes<T extends string>({
  nome,
  legenda,
  opcoes,
  valor,
  aoEscolher,
  inicio = false,
}: {
  nome: string
  legenda: string
  opcoes: { valor: T; nome: string }[]
  valor: string
  aoEscolher: (v: T) => void
  /** Primeira etapa: o título já é a pergunta, e há mais opções. */
  inicio?: boolean
}) {
  return (
    <fieldset className="mt-4">
      <legend className={inicio ? 'sr-only' : 'mb-2 text-sm font-medium text-tinta'}>{legenda}</legend>
      <div className={`grid grid-cols-2 gap-2.5 sm:gap-3 ${inicio ? 'sm:grid-cols-3' : ''}`}>
        {opcoes.map((o) => (
          <label
            key={o.valor}
            className="flex min-h-13 sm:min-h-14 cursor-pointer items-center justify-center rounded-md border-2 border-noite/15 bg-papel px-2 text-center text-[0.92rem] font-semibold transition hover:border-noite/50 has-checked:border-noite has-checked:bg-noite has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-sol sm:text-base"
          >
            <input type="radio" name={nome} value={o.valor} checked={valor === o.valor} onChange={() => aoEscolher(o.valor)} className="sr-only" />
            {o.nome}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
