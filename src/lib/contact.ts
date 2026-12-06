import { whatsappLink } from '../data/site'
import { scrollToId } from './scroll'

const message = 'Olá, Sopa Solar! Gostaria de solicitar um atendimento para o meu sistema solar.'

/** Abre o WhatsApp quando o número estiver configurado; senão leva à seção de contato. */
export function requestContact(service?: string) {
  const url = whatsappLink(service ? `Olá, Sopa Solar! Gostaria de solicitar: ${service}.` : message)
  if (url) window.open(url, '_blank', 'noopener,noreferrer')
  else scrollToId('contato')
}
