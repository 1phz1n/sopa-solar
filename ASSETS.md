# Materiais pendentes — Sopa Solar

Este documento lista **todas as imagens que o site espera receber**. Enquanto um arquivo não existir,
o site exibe automaticamente um espaço reservado com a proporção correta, o nome do arquivo e a resolução
recomendada. Basta salvar a foto no caminho indicado — nenhuma alteração de código é necessária.

> ⚠️ Use apenas fotografias reais da Sopa Solar (ou com licença de uso). Fotos de banco de imagens não devem
> ser apresentadas como serviços executados pela empresa, especialmente na seção **Trabalhos realizados**.

## Recomendações gerais

- Formato: **JPG** (qualidade 80–85%). Mantenha cada arquivo, de preferência, abaixo de **400 KB**.
- Os nomes devem ser **exatamente** os listados (minúsculas, sem acentos, extensão `.jpg`).
- Respeite a proporção: a imagem é recortada (`object-fit: cover`) para preencher o espaço.
- Evite textos, marcas d'água ou elementos importantes nas bordas.

## Já fornecidos ✅

| Arquivo | Uso |
| --- | --- |
| `public/assets/logo/SopaSolar_logo_horizontal_branco.png` | Original — base da versão web do cabeçalho e rodapé |
| `public/assets/logo/SopaSolar_logo_horizontal_escuro.png` | Original — logo para fundo claro |
| `public/assets/logo/sopa-solar-horizontal-*@web.png` | Versões redimensionadas (640 px) dos originais, sem alteração de proporção |
| `public/assets/logo/SopaSolar_simbolo_*.svg` / `.png` | Símbolo (favicon, elementos gráficos) |
| `public/assets/logo/SopaSolar_logo_vertical_*`, `SopaSolar_logotipo_*` | Disponíveis para usos futuros |
| `public/og-image.jpg` | Imagem de compartilhamento (1200 × 630), gerada a partir da logo oficial |

## Banners — `public/assets/banners/`

| Arquivo | Proporção | Resolução | Conteúdo sugerido |
| --- | --- | --- | --- |
| `hero.jpg` | 4:5 | 1600 × 2000 px | Placas solares instaladas em telhado, foto ampla e bem iluminada (imagem principal do topo) |
| `hero-detalhe.jpg` | 1:1 | 1000 × 1000 px | Detalhe técnico: inversor, string box ou conectores organizados |

## Sobre nós — `public/assets/about/`

| Arquivo | Proporção | Resolução | Conteúdo sugerido |
| --- | --- | --- | --- |
| `institucional.jpg` | 4:5 | 1600 × 2000 px | Equipe ou técnico da Sopa Solar trabalhando em uma instalação |
| `detalhe.jpg` | 3:2 | 1500 × 1000 px | Close de mãos/ferramentas durante um serviço técnico |

## Serviços — `public/assets/services/`

| Arquivo | Serviço | Proporção | Resolução | Conteúdo sugerido |
| --- | --- | --- | --- | --- |
| `relocacao.jpg` | 01 · Relocação de placas | 16:9 | 2400 × 1350 px | Desmontagem ou reinstalação de módulos em telhado |
| `instalacao.jpg` | 02 · Instalação com projeto e homologação | 4:5 | 1600 × 2000 px | Técnicos fixando estrutura ou módulos |
| `manutencao.jpg` | 03 · Manutenção | 4:3 | 2000 × 1500 px | Inspeção ou medição em inversor ou módulos |
| `padronizacao.jpg` | 04 · Padronização | 4:5 | 1600 × 2000 px | Quadro, string box ou cabeamento organizado e identificado |
| `adequacao.jpg` | 05 · Adequação e regularização | 16:9 | 2400 × 1350 px | Avaliação de uma instalação existente / execução de ajustes |

## Trabalhos realizados — `public/assets/projects/<trabalho>/`

A galeria tem 6 espaços preparados (`trabalho-01` a `trabalho-06`). Cada trabalho usa uma pasta própria:

| Arquivo | Proporção | Resolução |
| --- | --- | --- |
| `principal.jpg` | conforme tabela abaixo | conforme tabela abaixo |
| `extra-1.jpg`, `extra-2.jpg`, `extra-3.jpg` | 4:3 | 1600 × 1200 px |

| Pasta | Categoria atual | Proporção da principal | Resolução |
| --- | --- | --- | --- |
| `trabalho-01` | Relocação | 16:10 | 2400 × 1500 px |
| `trabalho-02` | Instalação | 4:5 | 1600 × 2000 px |
| `trabalho-03` | Manutenção | 1:1 | 1600 × 1600 px |
| `trabalho-04` | Padronização | 4:5 | 1600 × 2000 px |
| `trabalho-05` | Instalação | 1:1 | 1600 × 1600 px |
| `trabalho-06` | Relocação | 16:10 | 2400 × 1500 px |

Para cada trabalho, informe também (em `src/data/projects.ts`):

- **Título** curto do serviço executado;
- **Descrição** do que foi feito;
- **Localidade** (cidade/bairro), somente se o cliente autorizar;
- **Categoria**: Relocação, Instalação, Manutenção ou Padronização.

Para adicionar ou remover trabalhos, edite a lista `template` no mesmo arquivo.

## Informações de contato pendentes — `src/data/site.ts`

| Campo | Exemplo de formato |
| --- | --- |
| `whatsapp` | `5511999999999` (DDI + DDD + número, só dígitos) — ativa todos os botões de WhatsApp |
| `whatsappDisplay` | `(11) 99999-9999` |
| `instagram` | `sopasolar` (sem @) |
| `email` | `contato@...` |
| `address` | Endereço completo, se houver |

Campos vazios não aparecem no site publicado (em modo de desenvolvimento aparecem como "a informar").
