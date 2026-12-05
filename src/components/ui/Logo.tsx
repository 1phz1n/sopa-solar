type Props = { variant?: 'branco' | 'cor'; className?: string }

/** Logo oficial horizontal (versão 2). Proporção original 1697 × 422 preservada. */
export function Logo({ variant = 'branco', className = 'h-11 w-auto' }: Props) {
  return (
    <img
      src={`/assets/logo/sopa-solar-horizontal${variant === 'branco' ? '-branco' : ''}@web.png`}
      width={720}
      height={179}
      alt="Sopa Solar, serviços em energia solar"
      className={className}
      decoding="async"
    />
  )
}

/** Símbolo oficial em SVG. "branco" é a versão para fundos escuros. */
export function Symbol({ variant = 'cor', className = 'h-10 w-auto' }: { variant?: 'cor' | 'branco'; className?: string }) {
  return (
    <img
      src={`/assets/logo/SopaSolar_simbolo${variant === 'branco' ? '_branco' : ''}.svg`}
      width={128}
      height={128}
      alt=""
      aria-hidden
      className={className}
    />
  )
}
