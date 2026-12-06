import type { ImageSlot } from './assets'

export type ServiceId = 'relocacao' | 'instalacao' | 'manutencao' | 'padronizacao' | 'adequacao'

export type Service = {
  id: ServiceId
  number: string
  title: string
  short: string
  description: string
  /** Frase curta exibida no site */
  summary: string
  image: ImageSlot
}

export const services: Service[] = [
  {
    id: 'relocacao',
    summary: 'Desmontagem e reinstalação de módulos em um novo local.',
    number: '01',
    title: 'Relocação de placas solares',
    short: 'Relocação',
    description:
      'Realocação de módulos fotovoltaicos já instalados, incluindo desmontagem, adequação e reinstalação conforme as necessidades do cliente e as condições técnicas do projeto.',
    image: {
      src: '/assets/services/relocacao.jpg',
      ratio: '4:3',
      size: '1600 × 1200 px',
      alt: 'Técnico movimentando um módulo fotovoltaico no telhado',
      brief: 'Desmontagem ou reinstalação de módulos em telhado',
    },
  },
  {
    id: 'instalacao',
    summary: 'Instalação com projeto técnico e homologação na concessionária.',
    number: '02',
    title: 'Instalação com projeto e homologação',
    short: 'Instalação',
    description:
      'Serviços de instalação de sistemas fotovoltaicos, com desenvolvimento de projeto técnico e processo de homologação junto à concessionária de energia, conforme aplicável.',
    image: {
      src: '/assets/services/instalacao.jpg',
      ratio: '4:3',
      size: '1600 × 1200 px',
      alt: 'Técnicos instalando módulos fotovoltaicos',
      brief: 'Técnicos fixando estrutura ou módulos durante uma instalação',
    },
  },
  {
    id: 'manutencao',
    summary: 'Manutenção preventiva e corretiva para o sistema funcionar bem.',
    number: '03',
    title: 'Manutenção de sistemas fotovoltaicos',
    short: 'Manutenção',
    description:
      'Manutenção preventiva e corretiva de sistemas fotovoltaicos, identificação de problemas, avaliação de componentes e recuperação do funcionamento adequado.',
    image: {
      src: '/assets/services/manutencao.jpg',
      ratio: '4:3',
      size: '1600 × 1200 px',
      alt: 'Técnicos inspecionando módulos fotovoltaicos',
      brief: 'Técnico realizando inspeção ou medição em inversor ou módulos',
    },
  },
  {
    id: 'padronizacao',
    summary: 'Montagem e adequação do padrão de entrada de energia conforme as normas da concessionária.',
    number: '04',
    title: 'Padronização (padrão de entrada)',
    short: 'Padronização',
    description:
      'Montagem, troca e adequação do padrão de entrada de energia, como caixa de medição, disjuntor e aterramento, conforme as exigências da concessionária.',
    image: {
      src: '/assets/services/padronizacao.jpg',
      ratio: '4:3',
      size: '1600 × 1200 px',
      alt: 'Eletricista trabalhando em uma caixa de medição de energia',
      brief: 'Padrão de entrada de energia (caixa de medição)',
    },
  },
  {
    id: 'adequacao',
    summary: 'Avaliação e correção de irregularidades em instalações existentes.',
    number: '05',
    title: 'Adequação e regularização',
    short: 'Adequação',
    description:
      'Avaliação de instalações existentes, identificação de irregularidades e execução de adequações técnicas necessárias.',
    image: {
      src: '/assets/services/adequacao.jpg',
      ratio: '4:3',
      size: '1600 × 1200 px',
      alt: 'Técnico avaliando uma instalação fotovoltaica em telhado',
      brief: 'Avaliação de uma instalação existente / execução de ajustes',
    },
  },
]

export const steps = [
  { title: 'Contato', text: 'Você fala com a gente e conta o que precisa no seu sistema solar.' },
  { title: 'Avaliação', text: 'Entendemos a situação da instalação e o serviço adequado para o seu caso.' },
  { title: 'Planejamento', text: 'Definimos as etapas, o escopo e os próximos passos com você.' },
  { title: 'Execução', text: 'Executamos o serviço conforme o planejamento e as condições técnicas do local.' },
] as const

export const faq = [
  { q: 'Vocês atendem em quais cidades?', a: 'Atendemos em toda a Paraíba, da capital ao sertão.' },
  { q: 'Vocês realizam relocação de placas solares?', a: 'Sim. Fazemos a desmontagem e a reinstalação dos módulos em um novo local, conforme avaliação técnica.' },
  { q: 'Vocês fazem manutenção de sistemas já instalados?', a: 'Sim. Realizamos manutenção preventiva e corretiva em sistemas fotovoltaicos.' },
  { q: 'Vocês realizam instalação com projeto e homologação?', a: 'Sim. Desenvolvemos o projeto e cuidamos da homologação junto à concessionária, conforme cada caso.' },
  { q: 'Vocês fazem o padrão de entrada de energia?', a: 'Sim. Montamos e adequamos o padrão de entrada conforme as normas da concessionária.' },
] as const

/** Algumas cidades exibidas na faixa de cobertura. Atendimento em todo o estado. */
export const cities = [
  'João Pessoa',
  'Campina Grande',
  'Santa Rita',
  'Patos',
  'Bayeux',
  'Sousa',
  'Cabedelo',
  'Cajazeiras',
  'Guarabira',
  'Sapé',
  'Mamanguape',
  'Queimadas',
  'Monteiro',
  'Pombal',
  'Esperança',
  'Catolé do Rocha',
  'Itabaiana',
  'Princesa Isabel',
] as const
