# Marca DriveOn

## Conceito

**A curva.** Vista de cima, uma curva fechada de pista tem o desenho de um "D": entra reta, contorna e sai reta. A marca usa esse traçado para falar de direção, movimento e controle sem recorrer a um ícone de carro.

## Logotipo e símbolo

O símbolo tem duas partes: a **curva**, que é a pista, e o **traçado**, a forma menor que representa o carro seguindo por dentro dela. O nome usa contornos da Funnel Display, com "D" e "O" maiúsculos.

| Versão | Arquivo em `frontend/public/assets/brand` | Uso |
| --- | --- | --- |
| Horizontal | `logo-driveon.svg` | Fundos claros. É a versão principal |
| Horizontal clara | `logo-driveon-light.svg` | Fundos azuis ou fotos escuras |
| Compacta | `logo-driveon-compact.svg` | Espaços quadrados ou estreitos |
| Símbolo | `symbol-driveon.svg`, `symbol-driveon-light.svg` | Quando o nome já aparece por perto |
| Ícone | `favicon.svg`, `favicon-48.png`, `apple-touch-icon.png` | Aba do navegador e atalho no celular |

No código, use `<Brand />`, que troca as cores sozinho dentro de `.on-dark`.

| Parte | Fundo claro | Fundo escuro |
| --- | --- | --- |
| Curva e nome | `#121C3F` | `#FFFFFF` |
| Traçado | `#0F7482` | `#A5E1E4` |

### Regras

- **Área livre:** metade da altura do símbolo em todos os lados.
- **Tamanho mínimo:** 20px de altura para o logotipo e 16px para o símbolo.
- Não girar, contornar, aplicar sombra ou gradiente, nem trocar as cores.
- Não espelhar o símbolo. Só as fotos podem ter a curva invertida.
- Sobre foto, use a versão clara em uma área escura e uniforme.

## Personalidade

| A DriveOn é | A DriveOn não é |
| --- | --- |
| Segura | Agressiva |
| Atual | Futurista demais |
| Direta | Fria |
| Cuidadosa com detalhes | Ostentosa |

**Como escreve:** frases curtas, verbo no começo e preço sempre visível. O botão diz o que faz, como "Reservar" ou "Buscar carros".

## Linguagem visual

- **Forma:** um lado reto, outro redondo. O lado reto é a origem e o redondo aponta para onde se vai.
- **Encosto na borda:** blocos em "D" saem da margem da tela, como uma pista que continua fora do quadro. Na direita, a forma é espelhada.
- **Cor:** o azul meia-noite conduz, a água glacial chama a atenção e os cinzas descansam. Detalhes em [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## Fotografia

- Carros reais em lugares reais, com luz natural ou de estúdio e tons frios ou neutros.
- O carro aparece inteiro. O recorte pode tirar cenário, nunca frente, rodas ou traseira.
- Na página inicial, cada foto aparece uma única vez.
- No catálogo, a foto mostra o modelo cadastrado.
- Registre toda foto nova em [ASSET_SOURCES.md](ASSET_SOURCES.md) antes de publicar.
