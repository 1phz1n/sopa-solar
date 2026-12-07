import { Send, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { site, whatsappLink } from '../../data/site'
import { Symbol } from './Logo'

const SUGESTOES = ['Quero limpar minhas placas', 'Meu sistema parou de gerar', 'Quero um orçamento de manutenção', 'Quero instalar energia solar']

export function WhatsAppIcon({ className = 'size-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.4h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5c0-5.18 4.22-9.4 9.41-9.4 2.51 0 4.87.98 6.65 2.76a9.34 9.34 0 0 1 2.75 6.65c0 5.18-4.22 9.4-9.4 9.4m8-17.4A11.25 11.25 0 0 0 12.05.7C5.82.7.75 5.77.75 12c0 1.99.52 3.93 1.51 5.65L.65 23.5l5.98-1.57a11.3 11.3 0 0 0 5.41 1.38h.01c6.23 0 11.3-5.07 11.3-11.3 0-3.02-1.17-5.86-3.3-8" />
    </svg>
  )
}

/** Botão flutuante do WhatsApp que abre uma conversa rápida com a empresa. */
export function WhatsAppChat() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => window.matchMedia('(pointer: fine)').matches && inputRef.current?.focus(), 250)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!whatsappLink()) return null

  const enviar = (msg: string) => {
    const m = msg.trim() || 'Olá, Sopa Solar! Gostaria de mais informações.'
    window.open(whatsappLink(m)!, '_blank', 'noopener')
    setText('')
    setOpen(false)
  }

  return createPortal(
    <div className="fixed right-4 bottom-4 z-[80] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Conversa com a Sopa Solar no WhatsApp"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'bottom right' }}
            className="w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-12px_rgba(10,24,41,0.45)]"
          >
            <div className="flex items-center gap-3 bg-noite px-4 py-3.5 text-white">
              <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-white">
                <Symbol className="h-7 w-auto" />
                <span className="absolute right-0 bottom-0 size-3 rounded-full bg-[#25d366] ring-2 ring-noite" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium leading-tight">{site.name}</p>
                <p className="text-[0.8rem] text-white/65">Atendimento pelo WhatsApp</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Fechar conversa" className="grid size-9 place-items-center rounded-full transition hover:bg-white/10">
                <X className="size-5" />
              </button>
            </div>

            <div className="bg-areia px-4 py-4" style={{ backgroundImage: 'radial-gradient(rgba(16,36,61,0.06) 1px, transparent 1px)', backgroundSize: '14px 14px' }}>
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="relative max-w-[88%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[0.92rem] leading-snug text-noite shadow-sm"
              >
                <p>Olá! 👋 Aqui é a {site.name}.</p>
                <p className="mt-1">Como podemos ajudar com o seu sistema de energia solar?</p>
              </motion.div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {SUGESTOES.map((s) => (
                  <button
                    key={s}
                    onClick={() => enviar(s)}
                    className="rounded-full border border-sol/40 bg-white px-3 py-1.5 text-left text-[0.8rem] font-medium text-sol-600 transition hover:bg-sol hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault()
                enviar(text)
              }}
              className="flex items-end gap-2 border-t border-areia-300 bg-white p-3"
            >
              <textarea
                ref={inputRef}
                rows={1}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    enviar(text)
                  }
                }}
                placeholder="Escreva sua mensagem…"
                aria-label="Sua mensagem"
                className="max-h-28 min-h-11 flex-1 resize-none rounded-2xl bg-areia px-4 py-2.5 text-[0.92rem] text-noite outline-none placeholder:text-tinta/60 focus:ring-2 focus:ring-sol/50"
              />
              <button type="submit" aria-label="Enviar pelo WhatsApp" className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25d366] text-white transition hover:bg-[#1ebe5b]">
                <Send className="size-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Fechar conversa do WhatsApp' : 'Conversar no WhatsApp'}
        aria-expanded={open}
        className="group relative grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition hover:scale-105 sm:size-16"
      >
        {!open && <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-30 motion-reduce:hidden" />}
        {open ? <X className="relative size-7" /> : <WhatsAppIcon className="relative size-8" />}
      </button>
    </div>,
    document.body,
  )
}
