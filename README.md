# Sopa Solar — site institucional

Site institucional da **Sopa Solar**, empresa de serviços técnicos para sistemas fotovoltaicos
(relocação, instalação com projeto e homologação, manutenção, padronização e adequação).

> Serviço solar? Com a gente é sopa.

## Tecnologias

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion (Framer Motion) · GSAP + ScrollTrigger · Lenis · Lucide React · Poppins (fonte oficial da marca)

## Como rodar

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # build de produção em dist/
npm run preview   # pré-visualiza o build
```

## Estrutura

```
public/assets/          logo/ (oficial) · banners/ · about/ · services/ · projects/
src/data/site.ts        nome, slogans e canais de contato (WhatsApp, Instagram, e-mail, endereço)
src/data/content.ts     serviços, diferenciais, etapas e FAQ
src/data/projects.ts    galeria de trabalhos realizados
src/data/assets.ts      registro das imagens (caminho, proporção, resolução)
src/components/ui/      Button, Logo, MediaSlot (imagem + espaço reservado), Reveal/SplitText
src/components/sections Header, Hero, About, Services, Statement, Differentials, Projects, Process, Contact, Faq, Footer
src/lib/scroll.ts       Lenis + GSAP ScrollTrigger, navegação por âncoras
```

## Identidade visual

| Cor | Hex |
| --- | --- |
| Azul noite | `#0F2A44` |
| Sol | `#F5A623` |
| Areia | `#FBF7EF` |

Fonte: Poppins. As logos em `public/assets/logo/` são os arquivos oficiais, sem alterações de proporção.

## Imagens e conteúdo pendentes

Veja **[ASSETS.md](./ASSETS.md)**. Todas as fotos ainda não enviadas aparecem como espaços reservados com
proporção e nome de arquivo corretos — basta salvar a imagem no caminho indicado.

## WhatsApp

Preencha `contact.whatsapp` em `src/data/site.ts`. O botão "Falar com um especialista", o formulário de
contato (que monta a mensagem com nome, cidade e serviço) e os botões "Solicitar atendimento" de cada
serviço passam a abrir o WhatsApp automaticamente.

## Acessibilidade e desempenho

HTML semântico, link "pular para o conteúdo", navegação por teclado, `aria-*` em menu, FAQ e galeria,
respeito a `prefers-reduced-motion` (desliga Lenis, parallax e revelações), imagens com `loading="lazy"`,
fontes apenas no subconjunto latino e divisão de código por bibliotecas.
