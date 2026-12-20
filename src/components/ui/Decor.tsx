import type { ReactNode } from 'react'

function pontasEstrela(n = 14, externo = 49, interno = 34) {
  const p: string[] = []
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? interno : externo
    const a = (Math.PI * i) / n - Math.PI / 2
    p.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`)
  }
  return p.join(' ')
}
const PONTAS = pontasEstrela()

/** Estrela de pontas (selo). Cheia ou só o contorno. Aceita conteúdo no centro. */
export function Estrela({ className = '', contorno = false, children }: { className?: string; contorno?: boolean; children?: ReactNode }) {
  return (
    <span aria-hidden className={`pointer-events-none inline-grid place-items-center ${className}`}>
      <svg viewBox="0 0 100 100" className="col-start-1 row-start-1 size-full overflow-visible">
        <polygon
          points={PONTAS}
          fill={contorno ? 'none' : 'currentColor'}
          stroke={contorno ? 'currentColor' : 'none'}
          strokeWidth={contorno ? 2.2 : 0}
          strokeLinejoin="round"
        />
      </svg>
      {children && <span className="col-start-1 row-start-1">{children}</span>}
    </span>
  )
}

/** Raio. Cheio ou só o contorno. */
export function Raio({ className = '', contorno = false }: { className?: string; contorno?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={`pointer-events-none overflow-visible ${className}`}>
      <path
        d="M60 4 L18 58 H46 L38 96 L84 38 H55 Z"
        fill={contorno ? 'none' : 'currentColor'}
        stroke="currentColor"
        strokeWidth={contorno ? 5 : 0}
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Grade de bolinhas (3 × 3). */
export function Pontos({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none block ${className}`}
      style={{ backgroundImage: 'radial-gradient(circle, currentColor 4px, transparent 4.5px)', backgroundSize: '22px 22px' }}
    />
  )
}

/**
 * Título de seção: texto forte dentro de um bloco levemente inclinado,
 * com uma frase de apoio em laranja logo abaixo.
 */
export function Titulo({
  id,
  texto,
  sub,
  claro = false,
  centro = false,
  className = '',
}: {
  id: string
  texto: string
  sub?: string
  claro?: boolean
  centro?: boolean
  className?: string
}) {
  return (
    <div className={`${centro ? 'text-center' : ''} ${className}`}>
      <div className="relative inline-block">
        <h2
          id={id}
          className={`h-section -rotate-[1.5deg] px-5 pt-2 pb-3 sm:px-7 sm:pt-3 sm:pb-4 ${claro ? 'bg-white text-noite' : 'texto-3d bg-noite text-white'}`}
        >
          {texto}
        </h2>
        <Raio className="absolute -top-6 -right-5 size-11 rotate-12 text-sol sm:-right-7 sm:size-14" />
      </div>
      {sub && (
        <p className={`mt-6 max-w-xl font-display text-[1.7rem] leading-tight sm:text-[2.1rem] ${centro ? 'mx-auto' : ''} ${claro ? 'text-sol' : 'text-sol-600'}`}>
          {sub}
        </p>
      )}
    </div>
  )
}
