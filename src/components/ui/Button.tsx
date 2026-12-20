import { ArrowUpRight } from 'lucide-react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

type Variant = 'sol' | 'ghost-light' | 'ghost-dark' | 'noite' | 'mar'

const styles: Record<Variant, string> = {
  sol: 'bg-sol text-noite hover:bg-sol-300',
  noite: 'bg-noite text-areia hover:bg-noite-800',
  mar: 'bg-mar text-white hover:bg-mar-600',
  'ghost-light': 'text-areia ring-1 ring-inset ring-areia/30 hover:ring-areia/70 hover:bg-areia/5',
  'ghost-dark': 'text-noite ring-1 ring-inset ring-noite/25 hover:ring-noite/70 hover:bg-noite/5',
}

type Props = ComponentPropsWithoutRef<'button'> & {
  variant?: Variant
  icon?: ReactNode | false
  href?: string
  size?: 'md' | 'lg'
}

export function Button({ variant = 'sol', icon, children, className = '', href, size = 'md', ...rest }: Props) {
  const cls = `group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-md font-medium tracking-tight transition-[background-color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.97] ${
    size === 'lg' ? 'h-14 px-7 text-[0.95rem]' : 'h-12 px-6 text-sm'
  } ${styles[variant]} ${className}`
  const content = (
    <>
      <span className="relative">{children}</span>
      {icon !== false && (
        <span className="relative grid size-5 place-items-center overflow-hidden" aria-hidden>
          <span className="absolute transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-5 group-hover/btn:-translate-y-5">
            {icon ?? <ArrowUpRight className="size-[1.05rem]" strokeWidth={2} />}
          </span>
          <span className="absolute -translate-x-5 translate-y-5 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-0 group-hover/btn:translate-y-0">
            {icon ?? <ArrowUpRight className="size-[1.05rem]" strokeWidth={2} />}
          </span>
        </span>
      )}
    </>
  )
  if (href)
    return (
      <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        {content}
      </a>
    )
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  )
}
