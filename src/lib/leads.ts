import { whatsappLink } from '../data/site'

/** Dados enviados pelo formulário de contato. */
export type Lead = {
  nome: string
  telefone: string
  cidade: string
  servico: string
  mensagem: string
  origem: 'site'
  criadoEm: string
}

export type LeadResult = 'crm' | 'whatsapp' | 'indisponivel'

/**
 * Ponto único de integração com o CRM.
 * Quando o CRM existir, defina VITE_CRM_ENDPOINT (variável de ambiente no Netlify):
 * o formulário fará um POST com o lead em JSON para esse endereço.
 * Até lá, se houver número de WhatsApp configurado, a mensagem é aberta no WhatsApp.
 */
export async function submitLead(lead: Lead): Promise<LeadResult> {
  const endpoint = import.meta.env.VITE_CRM_ENDPOINT as string | undefined
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    })
    if (!res.ok) throw new Error(`CRM respondeu ${res.status}`)
    return 'crm'
  }

  const text = [
    'Olá, Sopa Solar! Gostaria de solicitar um atendimento.',
    '',
    `*Nome:* ${lead.nome}`,
    `*Telefone:* ${lead.telefone}`,
    `*Cidade:* ${lead.cidade}`,
    `*Serviço:* ${lead.servico}`,
    lead.mensagem ? `*Mensagem:* ${lead.mensagem}` : '',
  ]
    .filter(Boolean)
    .join('\n')
  const url = whatsappLink(text)
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer')
    return 'whatsapp'
  }
  return 'indisponivel'
}
