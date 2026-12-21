# Sopa Solar, site institucional

Site institucional da **Sopa Solar**, empresa de serviços técnicos para sistemas fotovoltaicos
(relocação, instalação com projeto e homologação, manutenção, padronização e adequação).

> Serviço solar? Com a gente é sopa.

## Tecnologias

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion (Framer Motion) · Lenis · Lucide React · Roboto Condensed (títulos) e Roboto (textos)

## Como rodar

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # build de produção em dist/
npm run preview   # pré-visualiza o build
```

## Estrutura

```
public/assets/          logo/ (oficial), banners/, services/, maintenance/
src/data/site.ts        nome, slogans e canais de contato (WhatsApp, Instagram, e-mail, endereço)
src/data/content.ts     serviços
src/data/assets.ts      registro das imagens (caminho, proporção, resolução)
src/components/ui/      Button, Logo, MediaSlot (imagem + espaço reservado), Reveal/SplitText
src/components/sections Header, Hero, Services, Maintenance, Contact, Footer
src/lib/scroll.ts       Lenis e navegação por âncoras
```

## Identidade visual (logo versão 2)

| Cor | Hex | Uso |
| --- | --- | --- |
| Azul profundo | `#10243D` | Fundos escuros, textos |
| Azul da marca | `#284A70` | "SOPA" no logo, apoio |
| Laranja | `#FF7A00` | "SOLAR" no logo, botões e destaques |
| Amarelo | `#FFD23F` | Início do degradê do sol |
| Areia | `#FBF7EF` | Fundo claro |

Tipografia no estilo forte e condensado do logo: Roboto Condensed nos títulos e Roboto nos textos.
As logos em `public/assets/logo/` são os arquivos oficiais da versão 2, sem alterações de proporção.

## Imagens e conteúdo pendentes

Veja **[ASSETS.md](./ASSETS.md)**. Todas as fotos ainda não enviadas aparecem como espaços reservados com
proporção e nome de arquivo corretos. Basta salvar a imagem no caminho indicado.

## WhatsApp

Preencha `contact.whatsapp` em `src/data/site.ts`. Os botões "Solicitar atendimento", "Agendar manutenção" e "Falar no WhatsApp" passam a abrir o WhatsApp
com uma mensagem pronta.

## Página /orcamento

Landing page em três etapas (serviço, detalhes e contato), em uma tela só, em `src/components/Orcamento.tsx`, sem menu nem rodapé.
O pedido segue o mesmo caminho do formulário de contato, descrito abaixo.

Qualquer outro endereço mostra a página 404 (`src/components/NaoEncontrada.tsx`).

## Formulário de contato e CRM

O formulário envia os dados por `src/lib/leads.ts`, o único ponto de integração:

- **Com CRM:** defina a variável `VITE_CRM_ENDPOINT` (no Netlify: *Project configuration › Environment variables*)
  e faça um novo deploy. O site enviará um `POST` em JSON para esse endereço com:
  `nome`, `telefone`, `cidade`, `servico`, `mensagem`, `origem` (`"site"`) e `criadoEm` (data ISO).
  O endpoint precisa aceitar requisições do domínio do site (CORS).
- **Sem CRM:** se houver número de WhatsApp em `src/data/site.ts`, a solicitação é aberta no WhatsApp com a
  mensagem pronta.

## Acessibilidade e desempenho

HTML semântico, link "pular para o conteúdo", navegação por teclado, `aria-*` em menu, FAQ e galeria,
respeito a `prefers-reduced-motion` (desliga Lenis, parallax e revelações), imagens com `loading="lazy"`,
fontes apenas no subconjunto latino e divisão de código por bibliotecas.
