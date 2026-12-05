/**
 * Dados institucionais da Sopa Solar.
 * Preencha os canais de contato quando forem confirmados — campos vazios
 * não são exibidos no site publicado (em desenvolvimento aparecem como "a informar").
 */
type Contact = { whatsapp: string; whatsappDisplay: string; instagram: string; email: string; address: string }

export const site = {
  name: 'Sopa Solar',
  slogan: 'Serviço solar? Com a gente é sopa.',
  slogans: [
    'Mexeu na placa? Chama o Sopa.',
    'Seu sistema solar em boas mãos.',
    'Da relocação à manutenção, é sopa.',
  ],
  summary:
    'Prestação de serviços técnicos para sistemas de energia solar fotovoltaica. Não comercializamos placas, kits ou inversores: cuidamos do sistema que você já possui e executamos instalações técnicas.',
  contact: {
    /** Somente dígitos, com DDI e DDD. Ex.: 5511999999999 */
    whatsapp: '',
    /** Como o número deve aparecer na tela. Ex.: (11) 99999-9999 */
    whatsappDisplay: '',
    /** Usuário do Instagram, sem @ */
    instagram: '',
    email: '',
    /** Endereço completo, se houver atendimento presencial */
    address: '',
  } as Contact,
}

export const nav = [
  { id: 'inicio', label: 'Início' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'sobre', label: 'Sobre nós' },
  { id: 'trabalhos', label: 'Trabalhos realizados' },
  { id: 'contato', label: 'Contato' },
] as const

export function whatsappLink(message?: string): string | null {
  const number = site.contact.whatsapp.replace(/\D/g, '')
  if (!number) return null
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}

export function instagramLink(): string | null {
  const user = site.contact.instagram.replace(/^@/, '')
  return user ? `https://instagram.com/${user}` : null
}
