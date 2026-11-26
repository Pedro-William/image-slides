# WILD / STORIES — Galeria Interativa

SPA responsiva desenvolvida com **Vite + React (JSX) + Tailwind CSS v4 + Lucide React**. A aplicação apresenta cinco animais (cachorros, urso, panda-gigante, leão e girafas) em um slider circular com imagens, títulos, curiosidades, indicadores, animação de transição e navegação por botões ou teclado.

## Referências

- [Aula 11 — Image Slider (Notion)](https://app.notion.com/p/Aula-11-Image-Slider-React-Tailwind-84802c506185825ba79801421a9267a9)
- [Board de desenvolvimento (Notion)](https://app.notion.com/p/ecc02c5061858339a4558102ed821e50)
- [Figma — WILD / STORIES Desktop](https://www.figma.com/design/M9uYIV5AskfRFf2VgmtYwJ?node-id=10-31)
- [Figma — WILD / STORIES Mobile](https://www.figma.com/design/M9uYIV5AskfRFf2VgmtYwJ?node-id=10-54)

> O Figma indicado no enunciado aponta para uma página de authentication forms; os artboards da atividade estão no arquivo linkado dentro do Notion (`M9uYIV5AskfRFf2VgmtYwJ`), nas páginas Desktop (1440 × 900) e Mobile (390 × 844).

## Como executar

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`. Para validar a build de produção:

```bash
npm run build
npm run lint
```

## Estrutura

```text
src/
├── App.jsx                    # layout da página, estado do slide e atalhos de teclado
├── index.css                  # Tailwind v4, @theme, fontes e animação de transição
├── components/
│   ├── Background.jsx         # elementos decorativos do fundo
│   ├── ImageSlider.jsx        # imagem, título, curiosidade e região aria-live
│   └── SliderControls.jsx     # botões anterior/próximo e indicadores
└── data/
    └── slides.js              # array único com os cinco animais
```

Os dados dos slides ficam em `src/data/slides.js`. Para alterar títulos ou curiosidades, edite apenas esse arquivo; os componentes consomem tudo via `props` e `map()`.

## Navegação e acessibilidade

- Botões **anterior** e **próximo**, com navegação circular (o último volta ao primeiro).
- Indicadores clicáveis com `role="tab"` e `aria-selected`.
- Atalhos de teclado: `ArrowLeft` e `ArrowRight`.
- `aria-live="polite"` anuncia o animal e a curiosidade atual.
- Imagens com `alt` descritivo, botões com `aria-label` e foco visível.
- Respeito a `prefers-reduced-motion` para a animação de entrada.

## Checkpoints da atividade

| # | Etapa | Commit |
|---|-------|--------|
| 01 | Preparar ambiente React e Vite | `chore: initialize image slider with vite` |
| 04 | Instalar e configurar Tailwind v4 | `chore: configure tailwind vite plugin` |
| 02 | Estruturar a página `App.jsx` | `feat: build static landing layout` |
| 03 | Construir `ImageSlider` e `SliderControls` | `feat: create static slider components` |
| 05 | Estilizar layout desktop e mobile | `style: implement responsive page layout` |
| 06 | Criar array unificado de slides | `feat: model wildlife slides` |
| 07 | Renderizar com `map` e `props` | incluído em `feat: create static slider components` |
| 08 | Navegação com `useState` e evento | incluído em `feat: build static landing layout` |
| 09 | Indicadores e animação suave | incluído em `feat: create static slider components` e `style: implement responsive page layout` |
| 10 | Teclado, testes e documentação | incluído em `feat: build static landing layout` e `docs: validate slider and complete README` |

## Imagens

O arquivo `slider.zip` citado no enunciado não estava disponível no projeto, então as cinco fotos foram obtidas do Wikimedia Commons e salvas em `public/images/` para que a aplicação funcione sem depender de uma CDN externa.

| Animal | Arquivo | Fonte |
|--------|---------|-------|
| Cachorros | `cachorros.jpg` | [Huskies at rest](https://commons.wikimedia.org/wiki/File:Huskiesatrest.jpg) |
| Urso | `urso.jpg` | [Kodiak bear](https://commons.wikimedia.org/wiki/File:2010-kodiak-bear-1.jpg) |
| Panda-gigante | `panda-gigante.jpg` | [Grosser Panda](https://commons.wikimedia.org/wiki/File:Grosser_Panda.JPG) |
| Leão | `leao.jpg` | [Lion in Serengeti](https://commons.wikimedia.org/wiki/File:020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg) |
| Girafas | `girafas.jpg` | [Giraffe in Mikumi](https://commons.wikimedia.org/wiki/File:Giraffe_Mikumi_National_Park.jpg) |

Se o professor disponibilizar o `slider.zip`, substitua os arquivos em `public/images/` mantendo os mesmos nomes.
