import type { ServiceId } from '../data/content'
import { scrollToId } from './scroll'

const EVENT = 'sopa:select-service'

/** Leva o visitante ao formulário de contato, com o serviço já selecionado quando informado. */
export function requestContact(service?: ServiceId) {
  window.dispatchEvent(new CustomEvent<ServiceId | undefined>(EVENT, { detail: service }))
  scrollToId('contato')
}

export function onServiceRequest(cb: (s: ServiceId | undefined) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<ServiceId | undefined>).detail)
  window.addEventListener(EVENT, handler)
  return () => window.removeEventListener(EVENT, handler)
}
