import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { stopScroll } from '../../lib/scroll'

/** Confirmação de envio do formulário. */
export function SuccessModal({ open, onClose }: { open: boolean; name?: string; onClose: () => void }) {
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
            className="relative w-full max-w-sm rounded-lg bg-white text-noite shadow-xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start gap-4 p-5 sm:p-6">
              <div className="min-w-0 flex-1">
                <h2 id="sucesso-titulo" className="font-semibold">
                  Solicitação enviada
                </h2>
                <p id="sucesso-texto" className="mt-1 text-[0.95rem] leading-relaxed text-tinta">
                  Em breve nossa equipe irá entrar em contato.
                </p>
              </div>
              <button ref={closeRef} onClick={onClose} aria-label="Fechar" className="-mt-1 -mr-1 grid size-8 shrink-0 place-items-center rounded text-tinta transition hover:bg-noite/5 hover:text-noite">
                <X className="size-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
