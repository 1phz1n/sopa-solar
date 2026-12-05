import type { ImageSlot } from './assets'

export type ServiceId = 'relocacao' | 'instalacao' | 'manutencao' | 'padronizacao' | 'adequacao'

export type Service = {
  id: ServiceId
  number: string
  title: string
  short: string
  description: string
  image: ImageSlot
}

export const services: Service[] = [
  {
    id: 'relocacao',
    number: '01',
    title: 'Relocação de placas solares',
    short: 'Relocação',
    description:
      'Realocação de módulos fotovoltaicos já instalados, incluindo desmontagem, adequação e reinstalação conforme as necessidades do cliente e as condições técnicas do projeto.',
    image: {
      src: '/assets/services/relocacao.jpg',
      ratio: '16:9',
      size: '2000 × 1125 px',
      alt: 'Técnico movimentando um módulo fotovoltaico no telhado',
      brief: 'Desmontagem ou reinstalação de módulos em telhado',
    },
  },
  {
    id: 'instalacao',
    number: '02',
    title: 'Instalação com projeto e homologação',
    short: 'Instalação',
    description:
      'Serviços de instalação de sistemas fotovoltaicos, com desenvolvimento de projeto técnico e processo de homologação junto à concessionária de energia, conforme aplicável.',
    image: {
      src: '/assets/services/instalacao.jpg',
      ratio: '4:5',
      size: '1600 × 2000 px',
      alt: 'Técnicos instalando módulos fotovoltaicos',
      brief: 'Técnicos fixando estrutura ou módulos durante uma instalação',
    },
  },
  {
    id: 'manutencao',
    number: '03',
    title: 'Manutenção de sistemas fotovoltaicos',
    short: 'Manutenção',
    description:
      'Manutenção preventiva e corretiva de sistemas fotovoltaicos, identificação de problemas, avaliação de componentes e recuperação do funcionamento adequado.',
    image: {
      src: '/assets/services/manutencao.jpg',
      ratio: '4:3',
      size: '2000 × 1500 px',
      alt: 'Técnicos inspecionando módulos fotovoltaicos',
      brief: 'Técnico realizando inspeção ou medição em inversor ou módulos',
    },
  },
  {
    id: 'padronizacao',
    number: '04',
    title: 'Padronização de sistemas',
    short: 'Padronização',
    description:
      'Adequação, organização e padronização de instalações elétricas e componentes de sistemas fotovoltaicos, conforme requisitos técnicos aplicáveis.',
    image: {
      src: '/assets/services/padronizacao.jpg',
      ratio: '4:3',
      size: '1800 × 1350 px',
      alt: 'Técnicos realizando medições em inversor e cabeamento',
      brief: 'Quadro, string box ou cabeamento organizado e identificado',
    },
  },
  {
    id: 'adequacao',
    number: '05',
    title: 'Adequação e regularização',
    short: 'Adequação',
    description:
      'Avaliação de instalações existentes, identificação de irregularidades e execução de adequações técnicas necessárias.',
    image: {
      src: '/assets/services/adequacao.jpg',
      ratio: '16:9',
      size: '2400 × 1350 px',
      alt: 'Técnico avaliando uma instalação fotovoltaica em telhado',
      brief: 'Avaliação de uma instalação existente / execução de ajustes',
    },
  },
]

export const pillars = [
  {
    title: 'Atendimento especializado',
    text: 'Um atendimento dedicado exclusivamente a serviços em sistemas fotovoltaicos, do primeiro contato à conclusão do serviço.',
  },
  {
    title: 'Execução técnica',
    text: 'Cada serviço é planejado e executado considerando as condições técnicas da instalação e as necessidades de cada cliente.',
  },
  {
    title: 'Organização e padronização',
    text: 'Instalações organizadas, componentes identificados e cabeamento adequado fazem parte da forma como trabalhamos.',
  },
  {
    title: 'Soluções para sistemas existentes',
    text: 'Nosso foco é a estrutura que você já possui: relocar, manter, padronizar e adequar o sistema em que você investiu.',
  },
] as const

export const maintenanceReasons = [
  {
    title: 'Mais geração de energia',
    text: 'Poeira, sujeira e folhas sobre os módulos diminuem a luz captada e, com isso, a energia produzida pelo sistema.',
  },
  {
    title: 'Componentes preservados',
    text: 'Sol, chuva e variações de temperatura desgastam cabos, conexões e estruturas. O acompanhamento periódico ajuda a preservar cada parte do sistema.',
  },
  {
    title: 'Mais segurança',
    text: 'Inspeções identificam conexões soltas, aquecimentos e falhas elétricas antes que se tornem problemas maiores.',
  },
  {
    title: 'Investimento protegido',
    text: 'Um sistema bem cuidado continua entregando o resultado esperado ao longo dos anos de uso.',
  },
] as const

export const steps = [
  {
    title: 'Solicitação de atendimento',
    text: 'Você entra em contato e conta o que precisa no seu sistema solar.',
  },
  {
    title: 'Avaliação da necessidade',
    text: 'Entendemos a situação da instalação e o serviço adequado para o seu caso.',
  },
  {
    title: 'Planejamento do serviço',
    text: 'Definimos as etapas, o escopo e os próximos passos com você.',
  },
  {
    title: 'Execução técnica',
    text: 'O serviço é executado conforme o planejamento e as condições técnicas do projeto.',
  },
] as const

export const faq = [
  {
    q: 'A Sopa Solar vende placas e kits de energia solar?',
    a: 'Não. A Sopa Solar é especializada na prestação de serviços técnicos para sistemas fotovoltaicos.',
  },
  {
    q: 'Vocês realizam relocação de placas solares?',
    a: 'Sim. A empresa oferece serviços de relocação de módulos fotovoltaicos, conforme avaliação técnica.',
  },
  {
    q: 'Vocês fazem manutenção de sistemas já instalados?',
    a: 'Sim. São oferecidos serviços de manutenção de sistemas fotovoltaicos.',
  },
  {
    q: 'Vocês realizam instalação com projeto e homologação?',
    a: 'Sim, conforme as características e necessidades de cada projeto.',
  },
  {
    q: 'Vocês fazem padronização de sistemas solares?',
    a: 'Sim. A empresa presta serviços de adequação e padronização de instalações fotovoltaicas.',
  },
] as const
