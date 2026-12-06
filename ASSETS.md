# Materiais pendentes da Sopa Solar

Este documento lista as imagens do site e os materiais que ainda faltam. Em modo de desenvolvimento, um
arquivo ausente aparece como espaço reservado com a proporção correta e o nome esperado.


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
| `banners/contato.jpg` | Seção de contato (fundo) | tela inteira | [9875680](https://www.pexels.com/photo/industry-house-roof-technology-9875680/) |
| `about/sobre.jpg` | Quem somos | 21:9 (4:3 no celular) | [6961122](https://www.pexels.com/photo/solar-technicians-installing-solar-panels-6961122/) |
| `services/relocacao.jpg` | Serviço 01 | 4:3 | [6040783](https://www.pexels.com/photo/man-installing-solar-panels-6040783/) |
| `services/instalacao.jpg` | Serviço 02 | 4:3 | [8853507](https://www.pexels.com/photo/solar-technician-installing-solar-panel-8853507/) |
| `services/manutencao.jpg` | Serviço 03 | 4:3 | [14614021](https://www.pexels.com/photo/men-working-on-pv-panels-14614021/) |
| `services/padronizacao.jpg` | Serviço 04 (padrão de entrada) | 4:3 | [17842832](https://www.pexels.com/photo/electrician-by-fuse-box-17842832/) |
| `services/adequacao.jpg` | Serviço 05 | 4:3 | [6961110](https://www.pexels.com/photo/solar-technician-installing-solar-panels-6961110/) |
| `maintenance/manutencao-em-dia.jpg` | Manutenção em dia | 4:3 | [14614266](https://www.pexels.com/photo/men-working-with-solar-panels-14614266/) |

Recomendação para fotos próprias: JPG, qualidade 75 a 80%, até 400 KB, largura entre 1600 e 2400 px.

## Informações de contato pendentes: `src/data/site.ts`

| Campo | Exemplo de formato |
| --- | --- |
| `whatsapp` | `5511999999999` (DDI + DDD + número, só dígitos). Ativa todos os botões de WhatsApp |
| `whatsappDisplay` | `(11) 99999-9999` |
| `instagram` | `sopasolar` (sem @) |
| `email` | `contato@...` |
| `address` | Endereço completo, se houver |

Campos vazios não aparecem no site publicado (em modo de desenvolvimento aparecem como "a informar").
