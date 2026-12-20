import type { CSSProperties, ReactNode } from 'react'

/**
 * Onda para separar seções. `cor` é a cor da próxima seção (a que "entra" pela curva).
 * `lado` = 'baixo' desenha a onda no fim da seção atual; 'cima' no começo.
 */
export function Onda({ cor, lado = 'baixo', variante = 1, className = '' }: { cor: string; lado?: 'cima' | 'baixo'; variante?: 1 | 2; className?: string }) {
  const d =
    variante === 1
      ? 'M0 70 C 240 10, 480 10, 720 52 C 960 94, 1200 96, 1440 36 L1440 100 L0 100 Z'
      : 'M0 30 C 300 96, 620 98, 900 54 C 1120 20, 1300 24, 1440 60 L1440 100 L0 100 Z'
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 block h-[60px] w-full sm:h-[90px] ${lado === 'baixo' ? '-bottom-px' : '-top-px rotate-180'} ${className}`}
    >
      <path d={d} fill={cor} />
    </svg>
  )
}

/** Painel solar em 3D, desenhado com CSS (sem imagem). */
export function Painel3D({ className = '', style }: { className?: string; style?: CSSProperties }) {
  const celulas = Array.from({ length: 60 })
  return (
    <div className={`[perspective:1800px] ${className}`} style={style}>
      <div
        className="relative mx-auto aspect-[6/10] w-full [transform-style:preserve-3d]"
        style={{ transform: 'rotateX(56deg) rotateZ(-38deg)' }}
      >
        {/* sombra no chão */}
        <div className="absolute inset-[6%] translate-x-[10%] translate-y-[14%] rounded-[4%] bg-[#0a1a4a]/45 blur-2xl" style={{ transform: 'translateZ(-60px)' }} />
        {/* espessura da moldura */}
        {[1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
          <div key={k} className="absolute inset-0 rounded-[2.2%]" style={{ transform: `translateZ(${-k * 2.2}px)`, background: k > 6 ? '#8b95a3' : '#b9c2cd' }} />
        ))}
        {/* moldura */}
        <div className="absolute inset-0 rounded-[2.2%] bg-gradient-to-br from-[#f2f5f8] via-[#c9d1da] to-[#9aa5b3] p-[3.2%] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)]">
          <div className="relative grid size-full grid-cols-6 grid-rows-10 gap-[1.6%] overflow-hidden rounded-[1%] bg-[#dfe6ee] p-[1.2%]">
            {celulas.map((_, i) => (
              <span
                key={i}
                className="rounded-[3%]"
                style={{
                  background:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.10) 0 1px, transparent 1px 25%), linear-gradient(145deg, #2a5fd6 0%, #163c9e 45%, #0d2a78 100%)',
                }}
              />
            ))}
            {/* reflexo do céu */}
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0.08)_28%,transparent_45%,rgba(255,255,255,0.18)_70%,transparent_85%)]" />
          </div>
        </div>
      </div>
    </div>
  )
}

/** Nuvem branca com sombra suave. */
export function Nuvem({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 220 110" className={className} style={style}>
      <defs>
        <radialGradient id="nuvem-g" cx="45%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f1f4fa" />
          <stop offset="100%" stopColor="#cfd8e6" />
        </radialGradient>
        <filter id="nuvem-s" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#0b1f5c" floodOpacity="0.25" />
        </filter>
      </defs>
      <g filter="url(#nuvem-s)" fill="url(#nuvem-g)">
        <ellipse cx="60" cy="72" rx="46" ry="26" />
        <circle cx="92" cy="52" r="34" />
        <circle cx="134" cy="46" r="40" />
        <ellipse cx="164" cy="72" rx="44" ry="25" />
        <ellipse cx="112" cy="80" rx="70" ry="22" />
      </g>
    </svg>
  )
}

/** Título de seção: linha curta em laranja + título forte. */
export function Titulo({
  id,
  antes,
  texto,
  destaque,
  claro = false,
  centro = false,
  className = '',
}: {
  id: string
  antes: string
  texto: string
  destaque: string
  claro?: boolean
  centro?: boolean
  className?: string
}) {
  return (
    <div className={`${centro ? 'mx-auto text-center' : ''} ${className}`}>
      <p className={`font-display text-lg font-semibold sm:text-xl ${claro ? 'text-sol-300' : 'text-sol'}`}>{antes}</p>
      <h2 id={id} className={`h-section mt-2 text-balance ${claro ? 'text-white' : 'text-noite'}`}>
        {texto} <span className={claro ? 'text-sol-300' : 'text-mar'}>{destaque}</span>
      </h2>
    </div>
  )
}

/** Círculo de ícone no estilo da hero. */
export function IconeCirculo({ children, tom = 'mar', className = '' }: { children: ReactNode; tom?: 'mar' | 'sol' | 'branco'; className?: string }) {
  const t = {
    mar: 'bg-mar text-white shadow-[0_10px_24px_-10px_rgba(31,79,216,0.8)]',
    sol: 'bg-sol text-white shadow-[0_10px_24px_-10px_rgba(255,122,0,0.9)]',
    branco: 'bg-white text-mar shadow-[0_10px_24px_-10px_rgba(13,36,102,0.5)]',
  }[tom]
  return <span className={`grid size-14 shrink-0 place-items-center rounded-full ring-4 ring-white/70 ${t} ${className}`}>{children}</span>
}
