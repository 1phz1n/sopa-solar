/**
 * Registro central de todas as imagens do site.
 * Cada espaço tenta carregar `src`; se o arquivo ainda não existir em /public,
 * um espaço reservado com a proporção correta é exibido no lugar.
 * A documentação completa está em ASSETS.md (raiz do projeto).
 */
export type ImageSlot = {
  /** Caminho público do arquivo esperado */
  src: string
  /** Proporção, ex.: "4:5" */
  ratio: `${number}:${number}`
  /** Resolução recomendada, ex.: "1600 × 2000 px" */
  size: string
  /** Texto alternativo (acessibilidade) */
  alt: string
  /** O que a fotografia deve mostrar */
  brief: string
}

export const aspect = (ratio: ImageSlot['ratio']) => {
  const [w, h] = ratio.split(':').map(Number)
  return w / h
}

export const images = {
  hero: {
    src: '/assets/banners/hero.jpg',
    ratio: '4:5',
    size: '1600 × 2000 px',
    alt: 'Sistema fotovoltaico instalado em telhado',
    brief: 'Placas solares instaladas em telhado, foto ampla e bem iluminada',
  },
  heroDetail: {
    src: '/assets/banners/hero-detalhe.jpg',
    ratio: '1:1',
    size: '1000 × 1000 px',
    alt: 'Detalhe de componentes de um sistema fotovoltaico',
    brief: 'Detalhe técnico: inversor, string box ou conectores organizados',
  },
  about: {
    src: '/assets/about/institucional.jpg',
    ratio: '4:5',
    size: '1600 × 2000 px',
    alt: 'Equipe da Sopa Solar em atendimento técnico',
    brief: 'Equipe ou técnico da Sopa Solar trabalhando em uma instalação',
  },
  aboutDetail: {
    src: '/assets/about/detalhe.jpg',
    ratio: '3:2',
    size: '1500 × 1000 px',
    alt: 'Técnico realizando verificação em sistema solar',
    brief: 'Close de mãos/ferramentas durante um serviço técnico',
  },
} satisfies Record<string, ImageSlot>
