import type { ImageSlot } from './assets'

export const projectCategories = ['Relocação', 'Instalação', 'Manutenção', 'Padronização'] as const
export type ProjectCategory = (typeof projectCategories)[number]

export type Project = {
  id: string
  category: ProjectCategory
  /** Título curto do trabalho. Ex.: "Relocação de 12 módulos para nova cobertura" */
  title: string
  /** Descrição do serviço executado. Deixe vazio até ter o texto real. */
  description: string
  /** Cidade / bairro, se o cliente autorizar a divulgação */
  location?: string
  cover: ImageSlot
  gallery: ImageSlot[]
  /** Formato do bloco na galeria */
  layout: 'tall' | 'wide' | 'square'
}

/**
 * ESTRUTURA PREPARADA PARA TRABALHOS REAIS.
 * Os itens abaixo são espaços reservados e não representam serviços executados.
 * Para publicar um trabalho: adicione as fotos em /public/assets/projects/<id>/
 * e preencha título, descrição e localidade.
 */
function slot(id: string, file: string, ratio: ImageSlot['ratio'], size: string): ImageSlot {
  return {
    src: `/assets/projects/${id}/${file}`,
    ratio,
    size,
    alt: 'Fotografia de trabalho realizado pela Sopa Solar',
    brief: 'Foto real do serviço executado',
  }
}

function extras(id: string): ImageSlot[] {
  return [
    slot(id, 'extra-1.jpg', '4:3', '1600 × 1200 px'),
    slot(id, 'extra-2.jpg', '4:3', '1600 × 1200 px'),
    slot(id, 'extra-3.jpg', '4:3', '1600 × 1200 px'),
  ]
}

const template: Array<Pick<Project, 'category' | 'layout'> & { ratio: ImageSlot['ratio']; size: string }> = [
  { category: 'Relocação', layout: 'wide', ratio: '16:10', size: '2400 × 1500 px' },
  { category: 'Instalação', layout: 'tall', ratio: '4:5', size: '1600 × 2000 px' },
  { category: 'Manutenção', layout: 'square', ratio: '1:1', size: '1600 × 1600 px' },
  { category: 'Padronização', layout: 'tall', ratio: '4:5', size: '1600 × 2000 px' },
  { category: 'Instalação', layout: 'square', ratio: '1:1', size: '1600 × 1600 px' },
  { category: 'Relocação', layout: 'wide', ratio: '16:10', size: '2400 × 1500 px' },
]

const allSlots: Project[] = template.map((t, i) => {
  const id = `trabalho-${String(i + 1).padStart(2, '0')}`
  return {
    id,
    category: t.category,
    layout: t.layout,
    title: '',
    description: '',
    location: '',
    cover: slot(id, 'principal.jpg', t.ratio, t.size),
    gallery: extras(id),
  }
})

/** Somente trabalhos com título preenchido aparecem no site. */
export const projects: Project[] = allSlots.filter((p) => p.title.trim() !== '')
export const projectSlots = allSlots
