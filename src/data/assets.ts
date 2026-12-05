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
    ratio: '3:2',
    size: '2400 × 1600 px',
    alt: 'Módulos fotovoltaicos iluminados pelo sol do fim de tarde',
    brief: 'Módulos solares em telhado, foto ampla',
  },
  band: {
    src: '/assets/banners/faixa.jpg',
    ratio: '3:2',
    size: '1920 × 1280 px',
    alt: 'Módulos fotovoltaicos sob céu azul',
    brief: 'Módulos solares, foto ampla',
  },
  contact: {
    src: '/assets/banners/contato.jpg',
    ratio: '4:3',
    size: '1600 × 1200 px',
    alt: 'Vista aérea de casa com sistema fotovoltaico no telhado',
    brief: 'Vista aérea de residência com sistema solar',
  },
  about: {
    src: '/assets/about/institucional.jpg',
    ratio: '4:5',
    size: '1400 × 2100 px',
    alt: 'Técnico com equipamento de segurança sobre módulos fotovoltaicos',
    brief: 'Técnico trabalhando em uma instalação',
  },
  aboutDetail: {
    src: '/assets/about/detalhe.jpg',
    ratio: '3:2',
    size: '1500 × 1000 px',
    alt: 'Técnicos fixando módulos fotovoltaicos',
    brief: 'Close de um serviço técnico',
  },
  maintenance: {
    src: '/assets/maintenance/manutencao-em-dia.jpg',
    ratio: '4:5',
    size: '1800 × 1200 px',
    alt: 'Equipe realizando a limpeza de módulos fotovoltaicos',
    brief: 'Limpeza e manutenção de módulos',
  },
} satisfies Record<string, ImageSlot>
