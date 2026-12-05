import { ArrowUp, AtSign, Mail, MapPin, MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { services } from '../../data/content'
import { instagramLink, nav, site, whatsappLink } from '../../data/site'
import { requestService } from '../../lib/events'
import { scrollToId } from '../../lib/scroll'
import { Logo } from '../ui/Logo'

const pending = import.meta.env.DEV ? 'a informar' : null
const year = new Date().getFullYear()

export function Footer() {
  const c = site.contact
  const contacts: Array<{ icon: ReactNode; label: string; value: string | null; href: string | null }> = [
    { icon: <MessageCircle className="size-4" />, label: 'WhatsApp', value: c.whatsappDisplay || null, href: whatsappLink() },
    { icon: <AtSign className="size-4" />, label: 'Instagram', value: c.instagram ? `@${c.instagram.replace(/^@/, '')}` : null, href: instagramLink() },
    { icon: <Mail className="size-4" />, label: 'E-mail', value: c.email || null, href: c.email ? `mailto:${c.email}` : null },
    { icon: <MapPin className="size-4" />, label: 'Endereço', value: c.address || null, href: null },
  ]
  const visible = contacts.filter((x) => x.value || pending)

  return (
    <footer className="relative bg-noite-950 text-areia">
      <div className="container-site pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="h-10 w-auto" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-areia/60">{site.summary}</p>
            <p className="mt-6 text-sm font-medium text-sol">{site.slogan}</p>
          </div>

          <FooterCol title="Navegação" className="lg:col-span-2 lg:col-start-6">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId(n.id)
                  }}
                  className="link"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Serviços" className="lg:col-span-3">
            {services.map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => requestService(s.id)} className="link text-left">
                  {s.title}
                </button>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Contato" className="lg:col-span-3">
            {visible.length === 0 && (
              <li>
                <button type="button" onClick={() => requestService()} className="link text-left">
                  Solicitar atendimento
                </button>
              </li>
            )}
            {visible.map((x) => (
              <li key={x.label} className="flex items-start gap-3">
                <span className="mt-0.5 text-sol" aria-hidden>
                  {x.icon}
                </span>
                <span>
                  <span className="block text-xs text-areia/40">{x.label}</span>
                  {x.href ? (
                    <a href={x.href} className="link" target={x.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                      {x.value}
                    </a>
                  ) : (
                    <span className={x.value ? '' : 'text-areia/30 italic'}>{x.value ?? pending}</span>
                  )}
                </span>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-areia/10 pt-8 text-xs text-areia/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Sopa Solar. Serviços técnicos para sistemas fotovoltaicos. Não comercializamos placas, kits ou inversores.
          </p>
          <button type="button" onClick={() => scrollToId('inicio')} className="group inline-flex items-center gap-2 self-start transition-colors hover:text-areia sm:self-auto">
            Voltar ao topo
            <span className="grid size-8 place-items-center rounded-full ring-1 ring-areia/20 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
              <ArrowUp className="size-3.5" aria-hidden />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-xs font-medium tracking-[0.2em] text-areia/40 uppercase">{title}</h2>
      <ul className="mt-6 space-y-3 text-sm text-areia/75">{children}</ul>
    </div>
  )
}
