import { instagramLink, site, whatsappLink } from '../../data/site'
import { Logo } from '../ui/Logo'

const year = new Date().getFullYear()

export function Footer() {
  const c = site.contact
  const items = [
    c.whatsappDisplay && { label: c.whatsappDisplay, href: whatsappLink() },
    c.instagram && { label: `@${c.instagram.replace(/^@/, '')}`, href: instagramLink() },
    c.email && { label: c.email, href: `mailto:${c.email}` },
    c.address && { label: c.address, href: null },
  ].filter(Boolean) as Array<{ label: string; href: string | null }>

  return (
    <footer className="border-t border-noite/10 bg-white text-noite">
      <div className="container-site flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <Logo variant="cor" className="h-12 w-auto self-start" />
        {items.length > 0 && (
          <ul className="flex flex-col gap-2 text-sm text-tinta md:flex-row md:gap-8">
            {items.map((x) => (
              <li key={x.label}>
                {x.href ? (
                  <a href={x.href} className="link" target={x.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                    {x.label}
                  </a>
                ) : (
                  x.label
                )}
              </li>
            ))}
          </ul>
        )}
        <p className="text-xs text-tinta">© {year} Sopa Solar</p>
      </div>
    </footer>
  )
}
