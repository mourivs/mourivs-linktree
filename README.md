# mourivs.mp4

**Dev Full Stack · AI Video Production**

Site pessoal imersivo com efeitos cinematográficos — text scramble, partículas interativas, portais 3D e transições fullscreen.

---

## Visão geral

Três portais principais:

| Portal | Função |
|---|---|
| **PORTFÓLIO** | Overlay fullscreen com carrossel de vídeos e imagens, tabs por categoria (Edição / Design / Projetos) e lightbox |
| **FIREFLY 3D PACK** | Produto no Hotmart — +100 prompts para vídeos 3D cinematográficos com Adobe Firefly (R$67) |
| **CONTRATAR** | Qualificação de lead → animação de carta → WhatsApp com mensagem pré-preenchida |

---

## Stack

- HTML · CSS · JavaScript puro (zero dependências)
- Fontes: Space Grotesk 800 + Inter 400/500 (Google Fonts)
- Canvas API para partículas interativas

---

## Estrutura

```
mourivs-linktree/
├── index.html          — página principal
├── style.css           — estilos globais + portais + overlays
├── main.js             — preloader, scramble, partículas, portais
├── portfolio.css       — overlay de portfólio
├── portfolio.js        — dados e lógica do portfólio (edite PORTFOLIO_DATA)
├── css/
│   ├── variables.css
│   ├── reset.css
│   ├── preloader.css
│   ├── entrance.css
│   ├── portals.css
│   └── hire.css
├── js/
│   ├── preloader.js
│   ├── scramble.js
│   ├── particles.js
│   ├── portals.js
│   └── hire.js
└── assets/
    ├── images/         — og-image, produto, carrossel
    └── video/          — entrada.mp4, loop.mp4, vídeos do portfólio
```

---

## Efeitos

- **Preloader** — ponto branco pulsando, fade out em 1s
- **Text Scramble** — caracteres aleatórios revelam "mourivs.mp4"
- **Partículas** — canvas global fixo, repulsão suave ao mouse, burst no ENTRAR
- **Tilt 3D** — cards respondem ao movimento do mouse (desabilitado no mobile)
- **Cursor customizado** — anel que muda de label por zona hover
- **Envelope animado** — flap abre, carta sobe, overlay voa para fora da tela

---

## Configurar antes de publicar

**1. Número do WhatsApp** — em `main.js`, busque `wa.me/55` e substitua pelo seu número.

**2. Link Hotmart** — já configurado em `index.html` (`gabrielpvpmoura.hotmart.host/master-prompting`).

**3. OG Image** — abra `assets/images/generate-og.html` no browser e baixe a imagem gerada como `og-image.png`.

**4. Portfólio** — edite o objeto `PORTFOLIO_DATA` no topo de `portfolio.js` para adicionar seus projetos.

---

## Deploy

O site é 100% estático — sem servidor, sem build. Basta subir a pasta.

**GitHub Pages**
```
Settings → Pages → Branch: master → / (root)
```
URL gerada: `https://seuusuario.github.io/nome-do-repo`

**Netlify**
Arrasta a pasta em [netlify.com/drop](https://netlify.com/drop) — site no ar em 30 segundos.

---

## Responsividade

| Breakpoint | Layout |
|---|---|
| `< 768px` | 1 coluna, sem tilt, sem cursor custom |
| `768px – 1024px` | Grid 2+1 centralizado |
| `> 1024px` | 3 colunas fullscreen, todos os efeitos |

---

*by [@mourivs.mp4](https://www.instagram.com/mourivs.mp4/)*
