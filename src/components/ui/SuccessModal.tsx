import { CheckCircle2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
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
          className="fixed inset-0 z-[100] grid place-items-center bg-noite/70 p-5 backdrop-blur-sm"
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
            className="relative w-full max-w-md rounded-[1.75rem] bg-white p-8 text-center text-noite shadow-2xl sm:p-10"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="absolute top-4 right-4 grid size-10 place-items-center rounded-full text-tinta transition hover:bg-noite/5 hover:text-noite"
            >
              <X className="size-5" />
            </button>
            <motion.div
              className="mx-auto grid size-16 place-items-center rounded-full bg-sol/12 text-sol"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 16 }}
            >
              <CheckCircle2 className="size-9" strokeWidth={1.8} />
            </motion.div>
            <h2 id="sucesso-titulo" className="h-card mt-6 text-3xl uppercase">
              Solicitação enviada
            </h2>
            <p id="sucesso-texto" className="mt-3 leading-relaxed text-tinta">
              {name ? `Obrigado, ${name}! ` : 'Obrigado! '}Recebemos seu pedido e em breve entraremos em contato.
            </p>
            <button
              ref={closeRef}
              onClick={onClose}
              className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full bg-sol font-medium text-noite transition hover:bg-sol-300"
            >
              Entendi
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
