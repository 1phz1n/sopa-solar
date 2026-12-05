import { ImageIcon } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { aspect, type ImageSlot } from '../../data/assets'

type Props = {
  slot: ImageSlot
  className?: string
  /** Tom do espaço reservado */
  tone?: 'light' | 'dark'
  /** Intensidade do parallax (0 = desligado) */
  parallax?: number
  /** Ignora a proporção (o container define a altura) */
  fill?: boolean
  priority?: boolean
  hoverZoom?: boolean
  compact?: boolean
  sizes?: string
}

/**
 * Imagem com espaço reservado. Se o arquivo de `slot.src` ainda não existir,
 * mostra um bloco com a proporção correta, o nome do arquivo esperado e a resolução recomendada.
 */
export function MediaSlot({ slot, className = '', tone = 'light', parallax = 0, fill, priority, hoverZoom, compact, sizes }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`])
  const useParallax = parallax > 0 && !reduce

  const dark = tone === 'dark'
  return (
    <div
      ref={ref}
      className={`group/media relative isolate overflow-hidden ${dark ? 'bg-noite-800 text-areia' : 'bg-areia-200 text-noite'} ${className}`}
      style={fill ? undefined : { aspectRatio: aspect(slot.ratio) }}
    >
      {state !== 'ok' && <Placeholder slot={slot} dark={dark} compact={compact} hidden={state === 'loading'} />}
      <motion.div
        className="absolute inset-0"
        style={useParallax ? { y, scale: 1 + (parallax * 2.2) / 100 } : undefined}
      >
        <div className={`absolute inset-0 transition-transform duration-[1.4s] ease-out-expo ${hoverZoom ? 'group-hover/media:scale-[1.05]' : ''}`}>
          {state !== 'missing' && (
            <img
              src={slot.src}
              alt={slot.alt}
              sizes={sizes}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : 'auto'}
              decoding="async"
              onLoad={() => setState('ok')}
              onError={() => setState('missing')}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
            />
          )}
        </div>
      </motion.div>
    </div>
  )
}

function Placeholder({ slot, dark, compact, hidden }: { slot: ImageSlot; dark: boolean; compact?: boolean; hidden: boolean }) {
  const file = slot.src.split('/assets/')[1]
  return (
    <div
      className={`absolute inset-0 flex flex-col justify-end transition-opacity duration-500 ${hidden ? 'opacity-0' : 'opacity-100'}`}
      role="img"
      aria-label={`Espaço reservado para fotografia: ${slot.alt}`}
    >
      <div className={`cells absolute inset-0 ${dark ? 'opacity-[0.07]' : 'opacity-[0.06]'}`} />
      <div
        className={`absolute inset-0 ${
          dark
            ? 'bg-[radial-gradient(ellipse_at_70%_20%,rgba(245,166,35,0.14),transparent_60%)]'
            : 'bg-[radial-gradient(ellipse_at_70%_20%,rgba(245,166,35,0.18),transparent_60%)]'
        }`}
      />
      <div className={`relative ${compact ? 'p-3' : 'p-5 sm:p-6'}`}>
        <div className="flex items-center gap-2 text-[0.65rem] font-medium tracking-[0.18em] uppercase opacity-60">
          <ImageIcon className="size-3.5" strokeWidth={1.75} aria-hidden />
          {compact ? slot.ratio : `Fotografia · ${slot.ratio}`}
        </div>
        {!compact && (
          <>
            <p className="mt-2 max-w-xs text-sm leading-snug font-medium opacity-80">{slot.brief}</p>
            <p className="mt-2 font-mono text-[0.68rem] break-all opacity-50">
              {file} · {slot.size}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
