/**
 * Dados institucionais da Sopa Solar.
 * Preencha os canais de contato quando forem confirmados. Campos vazios
 * não são exibidos no site publicado (em desenvolvimento aparecem como "a informar").
 */
type Contact = { whatsapp: string; whatsappDisplay: string; instagram: string; email: string; address: string }

export const site = {
  name: 'Sopa Solar',
  slogan: 'Serviço solar? Com a gente é sopa.',
  region: 'Atendemos em toda a Paraíba',
  summary:
    'Serviços técnicos e manutenção para sistemas de energia solar fotovoltaica em toda a Paraíba. Cuidamos do sistema que você já possui e executamos instalações com projeto e homologação.',
  contact: {
    /** Somente dígitos, com DDI e DDD. Ex.: 5511999999999 */
    whatsapp: '5583999356937',
    /** Como o número deve aparecer na tela. Ex.: (11) 99999-9999 */
    whatsappDisplay: '(83) 99935-6937',
    /** Usuário do Instagram, sem @ */
    instagram: '',
    email: '',
    /** Endereço completo, se houver atendimento presencial */
    address: '',
  } as Contact,
}

export const nav = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Quem somos' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'duvidas', label: 'Dúvidas' },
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
