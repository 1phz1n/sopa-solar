import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { nav, site, whatsappLink } from '../../data/site'
import { requestContact } from '../../lib/contact'
import { scrollToId, stopScroll } from '../../lib/scroll'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

const ease = [0.16, 1, 0.3, 1] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('inicio')
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > window.innerHeight - 90)
    setHidden(y > 480 && y > prev && !open)
  })

  // Seção ativa no menu
  useEffect(() => {
    const ids = nav.map((n) => n.id)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    stopScroll(open)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    requestAnimationFrame(() => scrollToId(id))
  }

  const solid = scrolled || open

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease }}
      >
        <div
          className={`transition-[background-color,box-shadow] duration-500 ${
            solid ? 'bg-white/[0.97] shadow-[0_8px_30px_-12px_rgba(16,36,61,0.25)] backdrop-blur-xl' : 'bg-transparent'
          }`}
        >
          <div className="container-site flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault()
                go('inicio')
              }}
              className="relative z-10 shrink-0"
              aria-label="Sopa Solar, ir para o início"
            >
              <Logo variant={solid ? 'cor' : 'branco'} className="h-10 w-auto lg:h-12" />
            </a>

            <nav aria-label="Principal" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {nav.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        go(n.id)
                      }}
                      aria-current={active === n.id ? 'true' : undefined}
                      className={`relative rounded-full px-3.5 py-2 text-[0.84rem] transition-colors duration-300 xl:px-4 ${
                        solid
                          ? active === n.id
                            ? 'text-noite'
                            : 'text-tinta hover:text-noite'
                          : active === n.id
                            ? 'text-white'
                            : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {active === n.id && (
                        <motion.span layoutId="nav-pill" className={`absolute inset-0 -z-10 rounded-full ${solid ? 'bg-noite/[0.07]' : 'bg-white/15'}`} transition={{ duration: 0.5, ease }} />
                      )}
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden sm:block">
                <Button onClick={() => requestContact()}>Solicitar orçamento</Button>
              </div>
              <button
                type="button"
                className={`relative z-10 grid size-11 place-items-center rounded-full ring-1 ring-inset transition-colors lg:hidden ${
                  solid ? 'text-noite ring-noite/20' : 'text-white ring-white/40'
                }`}
                aria-expanded={open}
                aria-controls="menu-mobile"
                aria-label={open ? 'Fechar menu' : 'Abrir menu'}
                onClick={() => setOpen((o) => !o)}
              >
                <span className="relative block h-3 w-5" aria-hidden>
                  <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-500 ease-out-expo ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
                  <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-500 ease-out-expo ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-white text-noite lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease }}
          >
            <nav aria-label="Menu móvel" className="container-site relative flex flex-1 flex-col justify-center pt-20">
              <ul className="space-y-1">
                {nav.map((n, i) => (
                  <li key={n.id} className="overflow-hidden">
                    <motion.a
                      href={`#${n.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        go(n.id)
                      }}
                      className="flex items-baseline gap-4 py-2 font-display text-[2.4rem] leading-tight font-bold uppercase xs:text-5xl"
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '100%' }}
                      transition={{ duration: 0.7, ease, delay: 0.15 + i * 0.05 }}
                    >
                      <span className={active === n.id ? 'text-sol-600' : ''}>{n.label}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-site relative space-y-5 pb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              <Button
                size="lg"
                className="w-full"
                onClick={() => {
                  setOpen(false)
                  requestContact()
                }}
              >
                Solicitar orçamento
              </Button>
              {whatsappLink() && (
                <a href={whatsappLink()!} className="block text-center text-sm text-tinta underline-offset-4 hover:underline">
                  WhatsApp {site.contact.whatsappDisplay}
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
