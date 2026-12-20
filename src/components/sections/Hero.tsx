import { motion, useReducedMotion } from 'motion/react'
import { images } from '../../data/assets'
import { whatsappLink } from '../../data/site'
import { requestContact } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Estrela, Pontos, Raio } from '../ui/Decor'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const surge = (delay: number, y = 26) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay },
  })
  const wa = whatsappLink('Olá, Sopa Solar! Gostaria de um orçamento.')

  return (
    <section id="inicio" aria-label="Apresentação" className="fundo-grade relative isolate overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-28">
      <div className="container-site grid items-center gap-16 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        <div className="relative">
          <motion.div {...surge(0.1)} className="relative inline-block">
            <h1 className="h-display texto-3d -rotate-[1.5deg] bg-noite px-5 pt-3 pb-4 text-balance text-white sm:px-8 sm:pt-4 sm:pb-6">
              Cuidamos do seu sistema solar.
            </h1>
            <Estrela className="absolute -top-9 -right-6 size-20 text-sol sm:-top-12 sm:-right-12 sm:size-28">
              <Raio className="size-8 text-white sm:size-11" />
            </Estrela>
          </motion.div>

          <motion.p {...surge(0.25)} className="mt-9 font-display text-[1.9rem] leading-tight text-sol-600 sm:text-[2.6rem]">
            Serviços técnicos e manutenção
          </motion.p>
          <motion.p {...surge(0.35)} className="mt-4 max-w-md text-lg leading-relaxed text-tinta">
            Instalação, manutenção, relocação e padronização de sistemas fotovoltaicos.
          </motion.p>

          <motion.div {...surge(0.45)} className="mt-9 flex flex-wrap items-center gap-4">
            <Button variant="noite" size="lg" onClick={() => requestContact()}>
              Solicitar orçamento
            </Button>
            {wa && (
              <Button variant="ghost-dark" size="lg" href={wa} icon={false}>
                Falar no WhatsApp
              </Button>
            )}
          </motion.div>

          <Pontos className="absolute right-[6%] bottom-[-3.5rem] hidden size-[66px] text-noite/25 lg:block" />
        </div>

        {/* Colagem com fotos reais */}
        <motion.div
          className="relative mx-auto aspect-square w-full max-w-[34rem]"
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.2 }}
        >
          <div aria-hidden className="absolute top-[6%] left-0 size-[74%] rounded-full border-[2.2rem] border-noite sm:border-[3rem]" />
          <div className="absolute top-0 right-0 size-[78%] overflow-hidden rounded-full border-[6px] border-papel bg-noite">
            <img
              src="/assets/services/instalacao.jpg"
              alt="Técnico fixando módulos fotovoltaicos na estrutura"
              className="size-full object-cover object-[50%_38%]"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="absolute bottom-[3%] left-[4%] w-[50%] -rotate-[5deg] border-[6px] border-white bg-white shadow-[8px_8px_0_#10243d]">
            <img src={images.hero.src} alt={images.hero.alt} className="aspect-[4/3] w-full object-cover" decoding="async" />
          </div>
          <Estrela contorno className="absolute right-[-3%] bottom-[-2%] size-[28%] text-sol" />
          <Raio contorno className="absolute top-[-2%] left-[4%] size-[13%] -rotate-12 text-sol" />
        </motion.div>
      </div>
    </section>
  )
}
