# Design System "Curva"

Os valores ficam em [tokens.css](frontend/src/styles/tokens.css). Os outros arquivos de `frontend/src/styles` usam esses tokens.

## 1. Cores

### Paleta

| Família | Tons |
| --- | --- |
| **Mata** (primária) | 950 `#061A14` · 900 `#0B2A20` · 800 `#113A2D` · 700 `#17503D` · 600 `#1F6A51` · 300 `#9CC4B4` · 100 `#DCEAE4` |
| **Lilás** (secundária e destaque) | 700 `#4B3699` · 600 `#6B52C8` · 400 `#B3A1F0` · 300 `#CDC0F7` · 200 `#E0D8FB` · 100 `#F0ECFD` |
| **Prata** (neutros) | 800 `#26312D` · 600 `#4A5853` · 500 `#5E6C67` · 400 `#7F8D88` · 300 `#B5C0BB` · 200 `#D6DEDB` · 100 `#E9EEEC` · 50 `#F4F6F5` |

### Papéis

| Token | Claro | Dentro de `.on-dark` | Uso |
| --- | --- | --- | --- |
| `--color-primary` | `#0B2A20` | `#CDC0F7` | Botão principal |
| `--color-primary-hover` | `#17503D` | `#FFFFFF` | Botão principal, mouse em cima |
| `--color-primary-active` | `#061A14` | `#B3A1F0` | Botão principal, pressionado |
| `--color-on-primary` | `#FFFFFF` | `#0B2A20` | Texto do botão principal |
| `--color-secondary` | `#CDC0F7` | igual | Cor de apoio |
| `--color-accent` | `#6B52C8` | igual | Ícones e traçado da marca |
| `--color-background` | `#FFFFFF` | – | Fundo da página |
| `--color-background-alt` | `#F4F6F5` | – | Faixas alternadas e área logada |
| `--color-surface` | `#FFFFFF` | – | Cartões, painéis e janelas |
| `--color-heading` | `#0B2A20` | `#FFFFFF` | Títulos e preços |
| `--color-text` | `#26312D` | `#DFE8E4` | Texto |
| `--color-text-muted` | `#5E6C67` | `#B9CBC4` | Texto de apoio |
| `--color-border` | `#D6DEDB` | branco 20% | Divisórias |
| `--color-border-control` | `#7F8D88` | branco 55% | Contorno de botões |
| `--color-hover` | `#F0ECFD` | branco 10% | Mouse em cima de itens |
| `--color-selected` | `#E0D8FB` | igual | Item escolhido |
| `--color-focus` | `#6B52C8` | `#CDC0F7` | Contorno do foco |

| Situação | Texto | Fundo |
| --- | --- | --- |
| Sucesso | `#17694C` | `#DCF1E7` |
| Alerta | `#835300` | `#FBEDCF` |
| Erro | `#B3202F` (mouse em cima `#8E1522`) | `#FDE8EA` |
| Informação | `#4B3699` | `#F0ECFD` |

### Contraste

| Combinação | Razão |
| --- | --- |
| Texto sobre branco | 13,5:1 |
| Texto de apoio sobre branco / prata 50 | 5,5:1 / 5,1:1 |
| Texto de apoio sobre verde | 9,1:1 |
| Verde sobre lilás 300 (e o inverso) | 9,1:1 |
| Pares de sucesso, alerta, erro e informação | 5,6:1 ou mais |
| Borda de campo sobre branco | 3,5:1 |

O lilás 600 sobre lilás 200 fica em 4,2:1. Use só em ícones.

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
- **Entre seções:** `--section`, de 72 a 144px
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

Na página inicial, as fotos deslizam 56px a partir da borda ao entrar na tela. Navegadores sem `animation-timeline` mostram as fotos já no lugar. Com `prefers-reduced-motion`, todas as animações são desligadas.

## 6. Componentes

| Componente | Onde fica | Observações |
| --- | --- | --- |
| Marca | `ui/Brand.jsx` | `<Brand />` e `<BrandName />` (rodapé) |
| Cabeçalho público | `Navbar.jsx` | Menu em tela cheia abaixo de 896px |
| Áreas logadas | `AppShell.jsx` | Barra verde para clientes, lateral branca para administração |
| Abertura de página | `PageHead.jsx`, `Welcome.jsx` | Título, texto e ação; ou foto e indicadores |
| Entrada e cadastro | `AuthLayout.jsx` | Painel em "D" sobre a foto |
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
| Mouse em cima | Muda o fundo; a seta avança 4px |
| Foco | Contorno de 3px, visível no uso por teclado |
| Pressionado | Tom mais escuro |
| Escolhido | Fundo lilás em "D" e texto mais forte |
| Desativado | Opacidade 55% |
| Carregando | Blocos `.skeleton` nas listas; botão desativado com texto próprio no envio |
| Vazio | Bloco `.empty` com explicação e, quando cabe, uma ação |
| Erro e sucesso | `Alert` junto ao formulário ou aviso no canto |

## 7. Ao criar algo novo

1. Use os tokens de papel (`--color-heading`), não os da paleta, sempre que houver um.
2. Em fundo verde, coloque `.on-dark` no bloco. Os componentes se ajustam sozinhos.
3. O lado redondo aponta para o centro da tela quando o bloco encosta na borda.
4. Use um botão principal por grupo de ações.
5. Confira em 320px, 768px e 1440px.
