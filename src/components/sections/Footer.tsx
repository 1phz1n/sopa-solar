import { ArrowUp, AtSign, Mail, MapPin } from 'lucide-react'
import type { ReactNode } from 'react'
import { services } from '../../data/content'
import { WhatsAppIcon } from '../ui/WhatsAppChat'
import { instagramLink, nav, site, whatsappLink } from '../../data/site'
import { requestContact } from '../../lib/contact'
import { scrollToId } from '../../lib/scroll'
import { Logo } from '../ui/Logo'

const pending = import.meta.env.DEV ? 'a informar' : null
const year = new Date().getFullYear()

export function Footer() {
  const c = site.contact
  const contacts: Array<{ icon: ReactNode; label: string; value: string | null; href: string | null }> = [
    { icon: <WhatsAppIcon className="size-[1.1rem] text-white" />, label: 'WhatsApp', value: c.whatsappDisplay || null, href: whatsappLink() },
    { icon: <AtSign className="size-4" />, label: 'Instagram', value: c.instagram ? `@${c.instagram.replace(/^@/, '')}` : null, href: instagramLink() },
    { icon: <Mail className="size-4" />, label: 'E-mail', value: c.email || null, href: c.email ? `mailto:${c.email}` : null },
    { icon: <MapPin className="size-4" />, label: 'Endereço', value: c.address || null, href: null },
  ]
  const visible = contacts.filter((x) => x.value || pending)

  return (
    <footer className="relative bg-mar-900 text-white">
      <div className="container-site pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="branco" className="h-14 w-auto" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">{site.summary}</p>
            <p className="mt-6 flex items-center gap-2 text-sm font-medium text-white">
              <MapPin className="size-4 text-sol" aria-hidden />
              {site.region}
            </p>
            <p className="mt-3 text-sm font-medium text-sol">{site.slogan}</p>
          </div>

          <FooterCol title="Navegação" className="lg:col-span-2 lg:col-start-5">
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

          <FooterCol title="Serviços" className="lg:col-span-3 lg:col-start-7">
            {services.map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => requestContact(s.id)} className="link text-left">
                  {s.title}
                </button>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Contato" className="lg:col-span-3 lg:col-start-10">
            {visible.length === 0 && (
              <li>
                <button type="button" onClick={() => requestContact()} className="link text-left">
                  Solicitar atendimento
                </button>
              </li>
            )}
            {visible.map((x) => (
              <li key={x.label} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-mar text-white" aria-hidden>
                  {x.icon}
                </span>
                <span>
                  <span className="block text-xs text-white/50">{x.label}</span>
                  {x.href ? (
                    <a href={x.href} className="link" target={x.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                      {x.value}
                    </a>
                  ) : (
                    <span className={x.value ? '' : 'text-white/40 italic'}>{x.value ?? pending}</span>
                  )}
                </span>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-8 pb-20 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pr-20 sm:pb-0">
          <p>
            © {year} Sopa Solar. Serviços e manutenção em sistemas fotovoltaicos.
          </p>
          <button type="button" onClick={() => scrollToId('inicio')} className="group inline-flex items-center gap-2 self-start transition-colors hover:text-white sm:self-auto">
            Voltar ao topo
            <span className="grid size-8 place-items-center rounded-full bg-sol text-white transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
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
      <h2 className="font-display text-lg font-bold text-white">{title}</h2>
      <ul className="mt-6 space-y-3 text-sm text-white/75">{children}</ul>
    </div>
  )
}
