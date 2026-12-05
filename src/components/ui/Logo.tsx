type Props = { variant?: 'branco' | 'escuro'; className?: string }

/** Logo oficial (horizontal). Proporção original 2221 × 557 preservada. */
export function Logo({ variant = 'branco', className = 'h-9 w-auto' }: Props) {
  return (
    <img
      src={`/assets/logo/sopa-solar-horizontal-${variant}@web.png`}
      width={640}
      height={161}
      alt="Sopa Solar"
      className={className}
      decoding="async"
    />
  )
}

/** Símbolo oficial em SVG. */
export function Symbol({ variant = 'cor', className = 'h-10 w-auto' }: { variant?: 'cor' | 'branco'; className?: string }) {
  return <img src={`/assets/logo/SopaSolar_simbolo_${variant}.svg`} width={112} height={92} alt="" aria-hidden className={className} />
}
