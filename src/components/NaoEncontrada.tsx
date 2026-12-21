import { useEffect } from 'react'
import { whatsappLink } from '../data/site'
import { Button } from './ui/Button'
import { Estrela, Pontos, Raio } from './ui/Decor'
import { Logo } from './ui/Logo'

/** Página 404: endereço que não existe no site. */
export function NaoEncontrada() {
  useEffect(() => {
    document.title = 'Página não encontrada | Sopa Solar'
  }, [])
  const wa = whatsappLink('Olá, Sopa Solar! Gostaria de um orçamento.')

  return (
    <div className="fundo-grade relative isolate flex min-h-dvh flex-col overflow-hidden">
      <div aria-hidden className="absolute -right-40 -bottom-44 -z-10 hidden size-[30rem] rounded-full border-[3rem] border-noite md:block" />
      <Raio contorno className="absolute top-[24%] right-[12%] -z-10 hidden size-28 rotate-12 text-sol lg:block" />
      <Pontos className="absolute bottom-[18%] left-[10%] -z-10 hidden size-[66px] text-noite/25 lg:block" />

      <header className="container-site py-6 lg:py-8">
        <a href="/" aria-label="Sopa Solar, ir para o início" className="inline-block">
          <Logo variant="cor" className="h-10 w-auto lg:h-12" />
        </a>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-5 pt-6 pb-24 text-center">
        <div className="relative">
          <p aria-hidden className="texto-3d -rotate-[1.5deg] bg-noite px-8 pt-3 pb-5 font-display text-[7rem] leading-none text-white sm:px-14 sm:pt-5 sm:pb-8 sm:text-[12rem]">
            404
          </p>
          <Estrela className="absolute -top-9 -right-7 size-20 text-sol sm:-top-12 sm:-right-12 sm:size-28">
            <Raio className="size-8 text-white sm:size-11" />
          </Estrela>
        </div>
        <h1 className="mt-10 font-display text-[1.9rem] leading-tight text-sol-600 sm:text-[2.6rem]">Página não encontrada</h1>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-tinta">O endereço pode ter mudado ou sido digitado errado.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button variant="noite" size="lg" href="/" icon={false}>
            Voltar ao início
          </Button>
          {wa && (
            <Button variant="ghost-dark" size="lg" href={wa} icon={false}>
              Falar no WhatsApp
            </Button>
          )}
        </div>
      </main>
    </div>
  )
}
