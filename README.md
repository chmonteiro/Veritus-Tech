# Veritus Tech: Landing Page

Landing page da Veritus Tech (infraestrutura de TI), construída com **React + Vite**, totalmente responsiva (desktop e mobile)

---

## Tecnologias

| Camada | Ferramenta |
| --- | --- |
| Biblioteca de UI | React 18 |
| Build e dev server | Vite 5 |
| Estilo | CSS puro com design tokens (custom properties), sem framework |
| Tipografia | Funnel Display e Funnel Sans, no próprio site (licença em `src/assets/fonts/OFL.txt`) |
| Ícones | SVG próprio (`ui/Icon.jsx`) + logos de marca (`ui/TechLogo.jsx`) |
| Deploy | Vercel |

Sem dependências de runtime além de `react` e `react-dom`: todo o resto (grid,
animações, menu, fibra óptica) é HTML, CSS e JavaScript próprios.

`npm run dev` abre o site, `npm run build` gera a versão final e `npm test`
faz o build e confere a geometria da fibra e o SEO das páginas geradas.

---

## Páginas e SEO

O build grava um HTML completo por página (`scripts/prerender.js`), com título,
descrição, canonical, Open Graph e dados estruturados. `sitemap.xml` e
`robots.txt` também saem do build: não edite nada disso à mão.

- **Página nova:** crie um arquivo em `src/data/pages/` copiando um existente.
  O nome do arquivo é o endereço. Use `type: 'guide'` para guia ou `service`
  para solução, e crie pelo menos um link para ela em `content.js`.
- **Domínio próprio:** troque `site.url` em `src/data/content.js`. É o único lugar.
- **Página atualizada:** mude `updated` no arquivo dela. O sitemap usa essa data.

### Variáveis de ambiente (Vercel, opcionais)

| Variável | Para quê |
| --- | --- |
| `VITE_GA_ID` | ID do Google Analytics 4 (`G-...`). Liga a medição, a pergunta de consentimento e o evento `generate_lead` nos links de WhatsApp, telefone e e-mail |
| `GOOGLE_SITE_VERIFICATION` | Código de verificação do Google Search Console |

---

## Ícone

`public/favicon.svg` é o desenho original. O mesmo traçado está em
`ui/Logo.jsx`, e os PNG e o ICO são exportações dele. Ao mudar o desenho,
exporte tudo de novo e aumente o `?v=` em `index.html` e no manifesto, porque
os navegadores guardam o favicon por muito tempo.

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
├── index.html                  # HTML base (ícones e fontes)
├── package.json
├── vite.config.js              # Build otimizado para Vercel
├── vercel.json                 # URLs sem .html, cache e cabeçalhos
├── scripts/prerender.js        # Grava o HTML de cada página no build
├── public/
│   ├── favicon.*, apple-touch-icon.png, icon-*.png, icone-veritus-tech.png
│   ├── manifest.webmanifest
│   ├── og-image.png            # Imagem de compartilhamento
│   └── img/                    # Imagens; -400, -560 e -720 são as versões menores
└── src/
    ├── main.jsx                # Entrada no navegador
    ├── entry-server.jsx        # Entrada da pré-renderização
    ├── App.jsx                 # Monta a página inicial, as internas e a 404
    ├── styles/
    │   ├── variables.css       # Design tokens (cores, fontes, espaçamentos)
    │   └── globals.css         # Reset, utilitários, botões, animação de entrada
    ├── data/
    │   ├── content.js          # Texto da página inicial, menu e contatos
    │   └── pages/              # Uma solução ou guia por arquivo
    ├── lib/
    │   ├── fiber.js            # Geometria do cabo (com teste ao lado)
    │   ├── seo.js              # Cabeçalho, dados estruturados, sitemap (com teste)
    │   ├── image.js            # Imagens responsivas
    │   ├── analytics.js        # Google Analytics 4, só com consentimento
    │   └── whatsapp.js         # Links do WhatsApp com mensagem pronta
    └── components/
        ├── fiber/
        │   ├── Fiber.jsx / .css        # Cabo (SVG) e luz (canvas)
        │   ├── Port.jsx                # Conector
        │   └── Scene.jsx / .css        # Palco: objeto + conectores
        ├── page/               # Modelo das páginas internas e 404
        ├── layout/
        │   ├── Header.jsx / .css       # Barra do topo, seção ativa, hamburguer
        │   ├── MobileMenu.jsx / .css   # Menu em tela cheia
        │   ├── StickyCta.jsx / .css    # CTA fixo no celular e no tablet
        │   ├── Consent.jsx / .css      # Pergunta de cookies (só com GA4 ligado)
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
