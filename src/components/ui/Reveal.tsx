import { motion, useReducedMotion, type Variants } from 'motion/react'
import type { ElementType, ReactNode } from 'react'

const ease = [0.16, 1, 0.3, 1] as const

type RevealProps = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'p' | 'span' | 'article' | 'header'
}

/** Fade + slide na entrada do elemento na tela. */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  const M = motion[as] as typeof motion.div
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </M>
  )
}

const container: Variants = { hidden: {}, show: (d: number) => ({ transition: { staggerChildren: 0.06, delayChildren: d } }) }
const word: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1, ease } },
}

type SplitProps = {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** Palavras (índices) destacadas na cor Sol */
  highlight?: number[]
  /** anima ao montar em vez de ao entrar na tela */
  immediate?: boolean
  id?: string
  highlightClass?: string
}

/** Revelação de texto palavra por palavra (máscara). */
export function SplitText({ text, as: Tag = 'h2', className, delay = 0, highlight = [], immediate, id, highlightClass = 'text-sol' }: SplitProps) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden className="block" variants={container} custom={delay} initial={reduce ? 'show' : 'hidden'} {...trigger}>
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top -mb-[0.08em]">
            <motion.span variants={reduce ? undefined : word} className={`inline-block ${highlight.includes(i) ? highlightClass : ''}`}>
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
