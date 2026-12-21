import { Check } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { services } from '../data/content'
import { whatsappLink } from '../data/site'
import { submitLead, type LeadResult } from '../lib/leads'
import { formatPhone } from '../lib/phone'
import { Button } from './ui/Button'
import { Estrela, Pontos, Raio } from './ui/Decor'
import { Logo } from './ui/Logo'

const ease = [0.16, 1, 0.3, 1] as const

const ETAPAS = ['Fatura', 'Projeto', 'Contato'] as const
const TITULOS = ['Informações da fatura', 'Informações do projeto', 'Informações de contato'] as const
const FATURAS = ['R$ 300 a R$ 499', 'R$ 500 a R$ 999', 'R$ 1.000 a R$ 5.000', 'Mais de R$ 5.000']
const TELHADOS = ['Cerâmica', 'Fibrocimento', 'Metálico', 'Laje', 'Solo']
const UFS = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ')

const campo =
  'w-full rounded-md border-2 border-noite/15 bg-papel px-4 py-3 text-noite transition placeholder:text-tinta/50 focus:border-noite focus:bg-white focus:outline-none'
const rotulo = 'mb-2 block text-sm font-medium text-tinta'

/** Página /orcamento: só o pedido de orçamento, em três etapas. */
export function Orcamento() {
  const reduce = useReducedMotion()
  const [etapa, setEtapa] = useState(0)
  const [fatura, setFatura] = useState('')
  const [telhado, setTelhado] = useState('')
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [uf, setUf] = useState('PB')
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
    !!fatura,
    !!telhado,
    nome.trim().length > 1 && telefone.replace(/\D/g, '').length >= 10 && !!uf && cidade.trim().length > 1,
  ][etapa]

  async function avancar(e: FormEvent) {
    e.preventDefault()
    if (!completo || enviando) return
    if (etapa < 2) return setEtapa(etapa + 1)
    setErro('')
    setEnviando(true)
    try {
      const r = await submitLead({
        nome: nome.trim(),
        telefone,
        cidade: uf === 'PB' ? cidade.trim() : `${cidade.trim()} - ${uf}`,
        servico: services.find((s) => s.id === 'instalacao')!.title,
        mensagem: `Valor da fatura: ${fatura}. Tipo de telhado: ${telhado}.`,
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

      <header className="container-site py-6 lg:py-8">
        <Logo variant="cor" className="h-10 w-auto lg:h-12" />
      </header>

      <main className="flex flex-1 items-center justify-center px-5 pt-2 pb-14 sm:pb-20">
        <motion.div
          className="relative w-full max-w-xl"
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <Estrela className="absolute -top-10 -right-3 z-10 size-20 text-sol sm:-top-12 sm:-right-12 sm:size-28">
            <Raio className="size-8 text-white sm:size-11" />
          </Estrela>

          <div className="rounded-md border-2 border-noite bg-white p-5 shadow-[8px_8px_0_#ff7a00] sm:p-10 sm:shadow-[10px_10px_0_#ff7a00]">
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
                    <div className="mt-8 text-center">
                      <h1
                        ref={titulo}
                        tabIndex={-1}
                        className="inline-block -rotate-[1.5deg] bg-noite px-4 pt-2 pb-2.5 font-display text-[1.7rem] leading-tight text-white outline-none texto-3d sm:px-6 sm:text-[2.3rem]"
                      >
                        {TITULOS[etapa]}
                      </h1>
                    </div>

                    {etapa === 0 && <Opcoes nome="fatura" legenda="Quanto você paga de energia por mês?" opcoes={FATURAS} valor={fatura} aoEscolher={setFatura} />}
                    {etapa === 1 && <Opcoes nome="telhado" legenda="Tipo de telhado" opcoes={TELHADOS} valor={telhado} aoEscolher={setTelhado} />}
                    {etapa === 2 && (
                      <div className="mt-7 space-y-5">
                        <p className="text-center text-sm text-tinta">Todos os campos são obrigatórios.</p>
                        <label className="block">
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
                        <div className="grid grid-cols-[6rem_1fr] gap-4">
                          <label className="block">
                            <span className={rotulo}>UF</span>
                            <select required name="uf" autoComplete="address-level1" value={uf} onChange={(e) => setUf(e.target.value)} className={campo}>
                              {UFS.map((u) => (
                                <option key={u}>{u}</option>
                              ))}
                            </select>
                          </label>
                          <label className="block">
                            <span className={rotulo}>Cidade</span>
                            <input required name="cidade" autoComplete="address-level2" maxLength={70} value={cidade} onChange={(e) => setCidade(e.target.value)} className={campo} placeholder="Sua cidade" />
                          </label>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <p className="mt-7 border-t-2 border-noite/10 pt-5 text-[0.82rem] leading-relaxed text-tinta">
                  Usamos seus dados somente para atender este pedido, conforme a{' '}
                  <strong className="font-semibold text-noite">Lei Geral de Proteção de Dados (LGPD)</strong>.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
                  <Button variant="ghost-dark" size="lg" icon={false} disabled={etapa === 0 || enviando} onClick={() => setEtapa(etapa - 1)} className="max-sm:px-3 disabled:pointer-events-none disabled:opacity-40">
                    Voltar
                  </Button>
                  <Button type="submit" size="lg" icon={false} disabled={!completo || enviando} className="max-sm:px-3 disabled:pointer-events-none disabled:opacity-45">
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
            <p className="mt-8 text-center text-sm text-tinta">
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

function Opcoes({ nome, legenda, opcoes, valor, aoEscolher }: { nome: string; legenda: string; opcoes: string[]; valor: string; aoEscolher: (v: string) => void }) {
  return (
    <fieldset className="mt-7">
      <legend className="mb-3 text-sm font-medium text-tinta">{legenda}</legend>
      <div className="grid grid-cols-2 gap-3">
        {opcoes.map((o) => (
          <label
            key={o}
            className="flex min-h-16 cursor-pointer items-center justify-center rounded-md border-2 border-noite/15 bg-papel px-2 text-center text-[0.92rem] font-semibold transition hover:border-noite/50 has-checked:border-noite has-checked:bg-noite has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-sol sm:text-base"
          >
            <input type="radio" name={nome} value={o} checked={valor === o} onChange={() => aoEscolher(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
