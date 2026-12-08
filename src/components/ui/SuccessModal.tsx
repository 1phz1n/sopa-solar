import { Check, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { site, whatsappLink } from '../../data/site'
import { stopScroll } from '../../lib/scroll'

/** Confirmação de envio do formulário. */
export function SuccessModal({ open, name, onClose }: { open: boolean; name?: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    stopScroll(true)
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      stopScroll(false)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-noite/60 p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sucesso-titulo"
            aria-describedby="sucesso-texto"
            className="relative w-full max-w-[26rem] rounded-lg bg-white text-noite shadow-xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start gap-4 p-6 sm:p-7">
              <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-[#e8f5ec] text-[#1e7a3c]">
                <Check className="size-5" strokeWidth={2.5} />
              </span>
              <div className="min-w-0 flex-1">
                <h2 id="sucesso-titulo" className="text-lg font-semibold">
                  Solicitação recebida
                </h2>
                <p id="sucesso-texto" className="mt-1.5 text-[0.95rem] leading-relaxed text-tinta">
                  {name ? `Obrigado, ${name}. ` : 'Obrigado. '}Em breve entraremos em contato pelo telefone informado.
                </p>
                {site.contact.whatsappDisplay && whatsappLink() && (
                  <p className="mt-3 text-sm text-tinta">
                    Se preferir, chame no WhatsApp:{' '}
                    <a href={whatsappLink()!} target="_blank" rel="noopener noreferrer" className="font-medium text-noite underline underline-offset-2">
                      {site.contact.whatsappDisplay}
                    </a>
                  </p>
                )}
              </div>
              <button onClick={onClose} aria-label="Fechar" className="-mt-1 -mr-1 grid size-8 shrink-0 place-items-center rounded text-tinta transition hover:bg-noite/5 hover:text-noite">
                <X className="size-4" />
              </button>
            </div>
            <div className="flex justify-end border-t border-noite/10 px-6 py-4 sm:px-7">
              <button ref={closeRef} onClick={onClose} className="h-10 rounded-md bg-noite px-5 text-sm font-medium text-white transition hover:bg-noite-800">
                Fechar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
