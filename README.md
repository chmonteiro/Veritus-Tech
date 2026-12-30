# Veritus Tech: Landing Page

Landing page da Veritus Tech (infraestrutura de TI), construída com **React + Vite**, totalmente responsiva (desktop e mobile)

---

## Tecnologias

| Camada | Ferramenta |
| --- | --- |
| Biblioteca de UI | React 18 |
| Build e dev server | Vite 5 |
| Estilo | CSS puro com design tokens (custom properties), sem framework |
| Tipografia | Funnel Display e Funnel Sans (Google Fonts) |
| Ícones | SVG próprio (`ui/Icon.jsx`) + logos de marca (`ui/TechLogo.jsx`) |
| Deploy | Vercel |

Sem dependências de runtime além de `react` e `react-dom`: todo o resto (grid,
animações, menu, fibra óptica) é HTML, CSS e JavaScript próprios.

`npm run dev` abre o site, `npm run build` gera a versão final e `npm test`
confere a geometria da fibra.

---

## Fibra óptica

O cabo é desenhado a partir dos conectores que existem na página, não de
coordenadas fixas. `Fiber.jsx` mede cada `<Port>`, `lib/fiber.js` calcula o
caminho e o cabo é refeito sempre que o layout muda.

- **Mover um conector:** mude a posição dele no CSS. O cabo acompanha.
- **Mudar o lado de chegada ou saída:** `--fiber-in` e `--fiber-out` no CSS do
  conector (`left`, `right`, `top`, `bottom`). Cada tamanho de tela tem o seu.
- **Seção nova com conector:** coloque `data-fiber-block` na seção e
  `data-fiber-scene` em volta dos conectores que se ligam entre si.
- **Não use** `transform`, `opacity` ou `z-index` entre a cena e o `<main>`: o
  cabo passaria a ficar na frente do objeto.

---

## Estrutura de pastas

```
veritus-tech/
├── index.html                  # HTML base (SEO, fontes, meta tags)
├── package.json
├── vite.config.js              # Build otimizado para Vercel
├── public/
│   ├── favicon.svg
│   ├── og-image.png            # Imagem de compartilhamento
│   ├── fundador.jpg            # Foto da seção "Quem somos"
│   └── img/                    # Objetos das soluções (webp transparente)
└── src/
    ├── main.jsx                # Entry point do React
    ├── App.jsx                 # Monta as seções na ordem da página
    ├── styles/
    │   ├── variables.css       # Design tokens (cores, fontes, espaçamentos)
    │   └── globals.css         # Reset, utilitários, botões, animação de entrada
    ├── data/
    │   └── content.js          # TODO o texto do site: edite aqui!
    ├── lib/
    │   ├── fiber.js            # Geometria do cabo (com teste ao lado)
    │   └── whatsapp.js         # Links do WhatsApp com mensagem pronta
    └── components/
        ├── fiber/
        │   ├── Fiber.jsx / .css        # Cabo (SVG) e luz (canvas)
        │   ├── Port.jsx                # Conector
        │   └── Scene.jsx / .css        # Palco: objeto + conectores
        ├── layout/
        │   ├── Header.jsx / .css       # Barra do topo, seção ativa, hamburguer
        │   ├── MobileMenu.jsx / .css   # Menu em tela cheia
        │   ├── StickyCta.jsx / .css    # CTA fixo no celular e no tablet
        │   └── Footer.jsx / .css
        ├── sections/           # Uma dupla .jsx/.css por seção da página
        │   ├── Hero.jsx / .css
        │   ├── About.jsx / .css          # Quem somos, fundador e para quem é
        │   ├── Solutions.jsx / .css      # Painel de portas + um capítulo por solução
        │   ├── SitePreview.jsx           # Tela ilustrativa de desenvolvimento web
        │   ├── Values.jsx / .css         # Corte da fibra: cinco camadas, cinco valores
        │   ├── Process.jsx / .css        # Etapas do atendimento
        │   ├── Faq.jsx / .css
        │   └── Contact.jsx / .css        # Formulário que monta a mensagem do WhatsApp
        └── ui/
            ├── Logo.jsx
            ├── Icon.jsx        # Ícones de traço, referenciados por nome
            ├── CheckList.jsx
            ├── TechLogo.jsx    # Logos oficiais da stack (MongoDB, React...)
            └── useReveal.js    # Hook de animação de entrada
```
