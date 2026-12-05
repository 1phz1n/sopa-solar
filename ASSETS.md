# Materiais pendentes da Sopa Solar

Este documento lista as imagens do site e os materiais que ainda faltam. Em modo de desenvolvimento, um
arquivo ausente aparece como espaço reservado com a proporção correta e o nome esperado.

> ⚠️ Na seção **Trabalhos realizados** use somente fotos reais de serviços da Sopa Solar.

## Recomendações gerais

- Formato: **JPG** (qualidade 80–85%). Mantenha cada arquivo, de preferência, abaixo de **400 KB**.
- Os nomes devem ser **exatamente** os listados (minúsculas, sem acentos, extensão `.jpg`).
- Respeite a proporção: a imagem é recortada (`object-fit: cover`) para preencher o espaço.
- Evite textos, marcas d'água ou elementos importantes nas bordas.

## Já fornecidos ✅

| Arquivo | Uso |
| --- | --- |
| `public/assets/logo/SopaSolar_logo_horizontal.png` | Logo oficial (versão 2) para fundos claros |
| `public/assets/logo/SopaSolar_logo_horizontal_branco.png` | Logo oficial (versão 2) para fundos escuros |
| `public/assets/logo/sopa-solar-horizontal*@web.png` | Versões redimensionadas (720 px) dos originais, sem alteração de proporção |
| `public/assets/logo/SopaSolar_simbolo*.svg` / `.png` | Símbolo (favicon e elementos gráficos) |
| `public/og-image.jpg` | Imagem de compartilhamento (1200 × 630), gerada a partir da logo oficial |

## Fotografias atuais (banco de imagens)

As fotos abaixo vêm do [Pexels](https://www.pexels.com/license/), com licença gratuita para uso comercial
e sem exigência de atribuição. São imagens ilustrativas de energia solar e **não** mostram serviços da Sopa Solar.
Para trocar por uma foto própria, basta substituir o arquivo mantendo o mesmo nome.

| Arquivo | Onde aparece | Proporção exibida | Foto original no Pexels |
| --- | --- | --- | --- |
| `banners/hero.jpg` | Topo do site (fundo) | tela inteira | [18306343](https://www.pexels.com/photo/black-solar-panels-18306343/) |
| `banners/faixa.jpg` | Faixa do slogan (fundo) | tela inteira | [15751136](https://www.pexels.com/photo/close-up-of-solar-panels-15751136/) |
| `banners/contato.jpg` | Seção de contato (fundo) | tela inteira | [9875680](https://www.pexels.com/photo/industry-house-roof-technology-9875680/) |
| `about/institucional.jpg` | Sobre nós | 4:5 | [8853505](https://www.pexels.com/photo/maintenance-man-standing-beside-a-solar-panel-8853505/) |
| `about/detalhe.jpg` | Sobre nós (detalhe) | 3:2 | [8853502](https://www.pexels.com/photo/solar-technician-installing-solar-panel-8853502/) |
| `services/relocacao.jpg` | Serviço 01 | 16:9 | [6040783](https://www.pexels.com/photo/man-installing-solar-panels-6040783/) |
| `services/instalacao.jpg` | Serviço 02 | 4:5 | [8853507](https://www.pexels.com/photo/solar-technician-installing-solar-panel-8853507/) |
| `services/manutencao.jpg` | Serviço 03 | 4:3 | [14614021](https://www.pexels.com/photo/men-working-on-pv-panels-14614021/) |
| `services/padronizacao.jpg` | Serviço 04 | 4:3 | [11645013](https://www.pexels.com/photo/construction-workers-at-work-11645013/) |
| `services/adequacao.jpg` | Serviço 05 | 16:9 | [6961110](https://www.pexels.com/photo/solar-technician-installing-solar-panels-6961110/) |
| `maintenance/manutencao-em-dia.jpg` | Manutenção em dia | 4:5 | [14614266](https://www.pexels.com/photo/men-working-with-solar-panels-14614266/) |

Recomendação para fotos próprias: JPG, qualidade 75 a 80%, até 400 KB, largura entre 1600 e 2400 px.

## Trabalhos realizados: `public/assets/projects/<trabalho>/`

A galeria fica oculta (com uma mensagem de "em breve") até que pelo menos um trabalho tenha título preenchido. Há 6 espaços preparados (`trabalho-01` a `trabalho-06`). Cada trabalho usa uma pasta própria:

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

## Informações de contato pendentes: `src/data/site.ts`

| Campo | Exemplo de formato |
| --- | --- |
| `whatsapp` | `5511999999999` (DDI + DDD + número, só dígitos). Ativa todos os botões de WhatsApp |
| `whatsappDisplay` | `(11) 99999-9999` |
| `instagram` | `sopasolar` (sem @) |
| `email` | `contato@...` |
| `address` | Endereço completo, se houver |

Campos vazios não aparecem no site publicado (em modo de desenvolvimento aparecem como "a informar").
