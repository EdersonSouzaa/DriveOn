# Design System "Curva"

Os valores ficam em [tokens.css](frontend/src/styles/tokens.css). Os outros arquivos de `frontend/src/styles` usam esses tokens.

## 1. Cores

### Paleta

| Família | Tons |
| --- | --- |
| **Marca**, azul meia-noite (primária) | 950 `#0A1128` · 900 `#121C3F` · 800 `#1B2958` · 700 `#283A78` · 600 `#364E9B` · 300 `#A3B1DC` · 100 `#DFE5F5` |
| **Destaque**, água glacial (secundária e destaque) | 700 `#0C5560` · 600 `#0F7482` · 400 `#74C8CF` · 300 `#A5E1E4` · 200 `#CDEFF0` · 100 `#E8F8F8` |
| **Neutro**, cinzas com um fio de azul | 800 `#272D3D` · 600 `#4C5468` · 500 `#5F687D` · 400 `#808A9E` · 300 `#B6BDCB` · 200 `#D7DCE5` · 100 `#EAEDF3` · 50 `#F4F6FA` |

Os tokens têm nomes neutros (`--marca-*`, `--destaque-*`, `--neutro-*`). Para trocar a paleta do site, altere só `tokens.css`. O logo em SVG, o favicon, a cor em `index.html` e os PDFs de `AdminReports.jsx` têm as cores gravadas e precisam ser trocados à parte.

### Papéis

| Token | Claro | Dentro de `.on-dark` | Uso |
| --- | --- | --- | --- |
| `--color-primary` | `#121C3F` | `#A5E1E4` | Botão principal |
| `--color-primary-hover` | `#283A78` | `#FFFFFF` | Botão principal, mouse em cima |
| `--color-primary-active` | `#0A1128` | `#74C8CF` | Botão principal, pressionado |
| `--color-on-primary` | `#FFFFFF` | `#121C3F` | Texto do botão principal |
| `--color-secondary` | `#A5E1E4` | igual | Cor de apoio |
| `--color-accent` | `#0F7482` | igual | Ícones e traçado da marca |
| `--color-background` | `#FFFFFF` | – | Fundo da página |
| `--color-background-alt` | `#F4F6FA` | – | Faixas alternadas e área logada |
| `--color-surface` | `#FFFFFF` | – | Cartões, painéis e janelas |
| `--color-heading` | `#121C3F` | `#FFFFFF` | Títulos e preços |
| `--color-text` | `#272D3D` | `#DFE4F2` | Texto |
| `--color-text-muted` | `#5F687D` | `#B9C3DE` | Texto de apoio |
| `--color-border` | `#D7DCE5` | branco 20% | Divisórias |
| `--color-border-control` | `#808A9E` | branco 55% | Contorno de botões |
| `--color-hover` | `#E8F8F8` | branco 10% | Mouse em cima de itens |
| `--color-selected` | `#CDEFF0` | igual | Item escolhido |
| `--color-focus` | `#0F7482` | `#A5E1E4` | Contorno do foco |

| Situação | Texto | Fundo |
| --- | --- | --- |
| Sucesso | `#17694C` | `#DCF1E7` |
| Alerta | `#835300` | `#FBEDCF` |
| Erro | `#B3202F` (mouse em cima `#8E1522`) | `#FDE8EA` |
| Informação | `#1F4F9C` | `#E5EDFB` |

### Contraste

| Combinação | Razão |
| --- | --- |
| Texto sobre branco | 13,7:1 |
| Texto de apoio sobre branco / neutro 50 | 5,6:1 / 5,2:1 |
| Texto de apoio sobre azul | 9,4:1 |
| Azul sobre água 300 (e o inverso) | 11,5:1 |
| Pares de sucesso, alerta, erro e informação | 5,6:1 ou mais |
| Borda de campo sobre branco | 3,5:1 |

A água 600 sobre água 200 fica em 4,5:1, no limite. Prefira usar só em ícones.

## 2. Tipografia

**Funnel Display** para títulos, preços e números. **Instrument Sans** para todo o resto. As duas são livres (SIL OFL 1.1), têm os acentos do português e ficam em `frontend/public/fonts`.

| Token | Tamanho | Peso | Uso |
| --- | --- | --- | --- |
| `--text-figure` | 56–120px | 300 | Indicadores da página inicial |
| `--text-hero` | 44–88px | 400 | Título de abertura |
| `--text-xl` | 38–72px | 400 | Títulos de destaque |
| `--text-page` | 34–56px | 400 | Título das páginas internas |
| `--text-title` | 32–52px | 450 | Títulos de seção |
| `--text-heading` | 26px | 450 | Blocos e cartões |
| `--text-lead` | 18–21px | 400 | Introduções |
| `--text-body` | 17px | 400 | Texto e botões (600) |
| `--text-small` | 15px | 400–600 | Rótulos, etiquetas e tabelas |

15px é o menor tamanho permitido. Os títulos têm espaçamento entre letras de -0,025em a -0,05em, mais fechado quanto maior a letra.

## 3. Espaço e grade

- **Espaços:** 4, 8, 12, 16, 24, 32, 48 e 64px (`--space-1` a `--space-16`)
- **Entre seções:** `--section`, de 80 a 160px
- **Margem lateral:** `--gutter`, de 20 a 72px
- **Largura do conteúdo:** `--wrap`, 1376px
- **Blocos na borda:** `--edge` alinha o texto de um bloco que encosta na tela com o conteúdo do restante da página

### Larguras de quebra

| Largura | O que muda |
| --- | --- |
| 640px | Busca da página inicial em duas colunas |
| 768px | Catálogo em duas colunas |
| 832px | Tabela de clientes deixa de ser lista |
| 896px | Menu público completo |
| 960px | Seções em duas colunas e entrada ao lado da foto |
| 1024px | Hero com foto ao lado do texto |
| 1152px | Menu completo nas áreas logadas |
| 1200px | Filtros do catálogo na lateral |

As linhas da frota no administrativo respondem à largura da própria lista, com container queries.

## 4. Forma, borda e elevação

| Token | Valor | Uso |
| --- | --- | --- |
| `--r` | 4px | Lado reto e campos |
| `--curve-sm` | 4 / 26px | Botões, etiquetas e avisos |
| `--curve-md` | 4 / 40px | Cartões, painéis e janelas |
| `--curve-lg` | 0 / 64–144px | Fotos e blocos encostados na esquerda |
| `--curve-lg-left` | espelhada | Fotos encostadas na direita |

- **Bordas:** 1,5px, só em campos e botões de contorno. Cartões se separam pelo fundo.
- **Sombra:** existe uma, `--shadow-float`, só para o que flutua: janelas, menus abertos e avisos.

## 5. Movimento

| Token | Valor | Uso |
| --- | --- | --- |
| `--fast` | 180ms | Cor, foco e setas |
| `--slow` | 640ms | Zoom da foto no cartão e aviso |
| `--ease` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Curva padrão |

O movimento fica em [motion.css](frontend/src/styles/motion.css) e segue a curva, do lado reto para o redondo. [motion.js](frontend/src/lib/motion.js) decide se ele roda.

| Onde | O que acontece |
| --- | --- |
| Abertura | O menu desce, a foto se abre em "D", o título sobe palavra por palavra e a busca entra pela esquerda. Um ponto de luz percorre a linha em volta da foto |
| Títulos | Sobem palavra por palavra (`<Words>` em `data-reveal="words"`) |
| Fotos | Abrem em curva e assentam no tamanho final (`photo` e `photo-right`) |
| Listas e cartões | Entram em sequência (`up` e `side`; `--i` define a ordem) |
| Ícones | São desenhados a traço |
| Números | Contam até o valor |
| Como funciona | A faixa se alarga, a pista é desenhada e uma luz dá voltas nela |
| Rolagem | Linha de progresso sob o menu e profundidade nas fotos, no computador |
| Áreas logadas, entrada e cadastro | Título, indicadores e cartões em sequência |

**Ligar e desligar.** As animações vêm ligadas por padrão, mesmo com "reduzir movimento" ativo no sistema. O botão no rodapé da página inicial desliga em todo o site e guarda a escolha no navegador. Desligado, todo o conteúdo aparece pronto. Os efeitos ligados à posição da rolagem só rodam em navegadores com `animation-timeline`; os demais funcionam em todos.

## 6. Componentes

| Componente | Onde fica | Observações |
| --- | --- | --- |
| Marca | `ui/Brand.jsx` | `<Brand />` e `<BrandName />` (rodapé) |
| Cabeçalho público | `Navbar.jsx` | Menu em tela cheia abaixo de 896px |
| Áreas logadas | `AppShell.jsx` | Barra azul para clientes, lateral branca para administração |
| Abertura de página | `PageHead.jsx`, `Welcome.jsx` | Título, texto e ação; ou foto e indicadores |
| Entrada e cadastro | `AuthLayout.jsx` | Cartão solto, de cantos regulares, entre o azul da marca e a foto |
| Botões | `.btn` | `--primary`, `--line`, `--danger`, `--block`, `--lg` |
| Botão de ícone | `.icon-btn` | 48px; sempre com `aria-label` |
| Campo, busca e seleção | `ui/Field.jsx` | Rótulo, ícone e sufixo ligados ao controle |
| Cartão de carro | `.car-card` | Foto 16:10, etiqueta, preço, dados e ações |
| Filtros | `.filters` | Fixos na lateral a partir de 1200px |
| Janela | `ui/Modal.jsx` | `photo`, `wide` e `sheet`; usa `<dialog>` |
| Aviso | `ui/Alert.jsx`, `.toast` | Erro, sucesso e informação |
| Situação | `ui/Status.jsx` | "D" cheio quando disponível; o texto acompanha sempre |
| Categorias | `.range` | Faixas com lado alternado |
| Trilho | `.rail` | Arrasta, rola ou usa as setas |
| Passos | `.track` | A pista da marca contornando os três passos |
| Depoimentos | `.voices` | Painel em "D", nomes e setas |
| Indicadores | `.figures`, `.metrics` | Números em peso leve |
| Recibo | `.receipt` | Resultado da calculadora |
| Tabela | `.table` | Vira lista abaixo de 832px, com `data-label` |
| Ícones | `ui/Icon.jsx` | SVG de traço único |

### Estados

| Estado | Tratamento |
| --- | --- |
| Mouse em cima | O fundo muda; no botão principal, a nova cor entra pelo lado reto. A seta avança 4px |
| Foco | Contorno de 3px, visível no uso por teclado |
| Pressionado | Tom mais escuro e leve redução do botão |
| Escolhido | Fundo água em "D" e texto mais forte |
| Desativado | Opacidade 55% |
| Carregando | Blocos `.skeleton` nas listas; botão desativado com texto próprio no envio |
| Vazio | Bloco `.empty` com explicação e, quando cabe, uma ação |
| Erro e sucesso | `Alert` junto ao formulário ou aviso no canto |

## 7. Ao criar algo novo

1. Use os tokens de papel (`--color-heading`), não os da paleta, sempre que houver um.
2. Em fundo azul, coloque `.on-dark` no bloco. Os componentes se ajustam sozinhos.
3. O lado redondo aponta para o centro da tela quando o bloco encosta na borda.
4. Use um botão principal por grupo de ações.
5. Confira em 320px, 768px e 1440px.
