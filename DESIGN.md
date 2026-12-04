---
name: Monochrome Editorial
source: https://www.design-extractor.com/ (extraído em 2026-11-27)
stack: Tailwind CSS v4 + CSS custom properties, tema claro/escuro via classe `.dark`
colors:
  light:
    bg-page: "#ffffff"
    bg-sunken: "#f7f7f7"
    bg-panel: "#fbfbfb"
    bg-panel-2: "#f5f5f5"
    bg-elevated: "#ffffff"
    text-primary: "#171717"
    text-secondary: "#525252"
    text-muted: "#737373"
    border-subtle: "#e5e5e5"
    border-strong: "#d4d4d4"
    grid-line: "#0000000f"
    pill-bg: "#ffffffd1"
    pill-border: "#0000001a"
    input-bg: "#ffffff"
    input-border: "#e5e5e5"
    card-bg: "#ffffff"
    card-border: "#e5e5e5"
    footer-border: "#ececec"
  dark:
    bg-page: "#0a0a0a"
    bg-sunken: "#101010"
    bg-panel: "#121212"
    bg-panel-2: "#1a1a1a"
    bg-elevated: "#171717"
    text-primary: "#fafafa"
    text-secondary: "#a3a3a3"
    text-muted: "#737373"
    border-subtle: "#262626"
    border-strong: "#404040"
    grid-line: "#ffffff0f"
    pill-bg: "#171717e0"
    pill-border: "#ffffff14"
    input-bg: "#171717"
    input-border: "#404040"
    card-bg: "#171717"
    card-border: "#2e2e2e"
    footer-border: "#262626"
  accent-gradient: ["#fb9296", "#c792ea", "#82aaff", "#64dcdc", "#82e6a0", "#f0d278", "#f5aa82"]
  danger: { light: "#e40014", dark: "#ff6568" }
typography:
  font-sans: '"Inter", ui-sans-serif, system-ui, sans-serif'
  font-mono: '"Geist Mono", ui-monospace, monospace'
  weights: [400, 500, 600, 700]
  display:   { size: "clamp(1.875rem, 8.5vw + 0.35rem, 5rem)", weight: 700, line-height: 0.95, tracking: "-0.05em" }
  h2-hero:   { size: "clamp(1.5rem, 4.5vw + 0.25rem, 2.5rem)", weight: 700, line-height: 1.1, tracking: "-0.04em" }
  h2:        { size: "clamp(1.5rem, 4vw, 2.25rem)", weight: 700, line-height: 1.1, tracking: "-0.04em" }
  h2-compact:{ size: "clamp(1.25rem, 4vw + 0.5rem, 2rem)", weight: 700, line-height: 1.1, tracking: "-0.04em" }
  lead:      { size: "clamp(16px, 2vw, 20px)", weight: 400, line-height: 1.35, tracking: "-0.02em" }
  h3:        { size: "1rem", weight: 600, line-height: 1.25, tracking: "-0.02em" }
  body:      { size: "1rem / 1.125rem (sm+)", weight: 400, line-height: 1.625 }
  small:     { size: "0.875rem", weight: 400-500, line-height: 1.375 }
  eyebrow:   { size: "0.75rem–0.875rem", weight: 600, transform: uppercase, tracking: "0.1em" }
  badge:     { size: "10px", weight: 600, transform: uppercase, tracking: "0.08em" }
spacing:
  base: "0.25rem (4px)"
  section-gap: { mobile: "2.5rem", sm: "3.5rem", lg: "4.5rem" }
  page-gutter: { mobile: "1rem", sm: "1.5rem" }
  max-width: { content: "1440px", hero: "980px", prompt: "600px", text: "36rem" }
radius:
  xs: 4px
  sm: 10px
  md: 14px
  lg: 18px
  xl: 24px
  2xl: 32px
  full: 9999px
shadows:
  input: { light: "0 1px 1px #0000000d, 0 8px 24px #00000014", dark: "0 1px 1px #00000059, 0 8px 24px #00000066" }
  card:  { light: "0 1px 2px #0000000a, 0 10px 24px #0000000f", dark: "0 1px 2px #00000073, 0 10px 24px #00000040" }
  footer-inset: { light: "inset 0 1px 0 #ffffffb3", dark: "inset 0 1px 0 #ffffff0a" }
motion:
  ease-default: "cubic-bezier(.4, 0, .2, 1)"
  ease-out-expo: "cubic-bezier(.22, 1, .36, 1)"
  ease-out-quint: "cubic-bezier(.23, 1, .32, 1)"
  duration-fast: 150ms
  duration-base: 200–260ms
  duration-hover-media: 350ms
---

# DESIGN.md — Monochrome Editorial

> Sistema de design extraído de design-extractor.com. Referência visual para qualquer UI deste projeto (Personal Finance Tracking). Agentes de código: usem os tokens do front matter como fonte da verdade e as regras abaixo para decidir *como* aplicá-los.

## 1. Overview

Estética **monocromática, editorial e silenciosa**. Quase tudo é escala de cinza neutro (família `neutral` do Tailwind); a hierarquia vem de **tipografia grande e apertada**, **espaço em branco generoso** e **camadas sutis de superfície** — não de cor. A única cor viva é um **gradiente conic pastel** usado com parcimônia como "brilho" em destaque (CTA principal / input em foco).

Características marcantes:
- Display enorme com `letter-spacing` bem negativo (-0.05em) e `line-height` < 1.
- Botões e inputs em formato **pílula** (`rounded-full`).
- Cards com sombra difusa em duas camadas (uma curta + uma longa e suave).
- Fundo do hero com **grade quadriculada de 220px** que some em fade para baixo.
- Paridade completa claro/escuro: todos os tokens trocam juntos sob `.dark`.
- Microanimações discretas: entrada com `opacity 0 → 1` + `translateY(12–22px → 0)`, zoom 1.03 em imagem no hover.

## 2. Colors

**Regra principal:** use tokens semânticos, nunca hex direto no componente.

| Papel | Token | Uso |
|---|---|---|
| Fundo da página | `--bg-page` | `body` |
| Fundo rebaixado | `--bg-sunken` | footer, áreas de "poço" |
| Painel | `--bg-panel` | cards, itens de FAQ |
| Painel 2 | `--bg-panel-2` | placeholder de imagem, chips numerados, hover |
| Elevado | `--bg-elevated` | botões ícone, popovers |
| Texto principal | `--text-primary` | títulos, valores, texto de botão invertido como fundo |
| Texto secundário | `--text-secondary` | parágrafos, links de nav |
| Texto suave | `--text-muted` | eyebrows, metadados, placeholders |
| Borda sutil | `--border-subtle` | divisores, borda de card/FAQ |
| Borda forte | `--border-strong` | hover de borda, anel de foco |

- **CTA primário é invertido:** `bg = --text-primary`, `text = --bg-page` (preto no claro, branco no escuro). Não existe "cor de marca".
- **Gradiente de destaque** (`accent-gradient`) é aplicado como `conic-gradient` animado, com alpha baixo (~35% na borda, ~8% no glow desfocado). Nunca como fundo sólido.
- **Vermelho** (`danger`) apenas para erro/validação.
- Grade de fundo: `--grid-line` (preto/branco a 6% de opacidade).

### Extensão para o app financeiro (não vem da fonte)
O site original é monocromático. Para finanças, adicione **apenas** cores semânticas de valor, discretas e dessaturadas, e use-as só no número/ícone — nunca em fundos grandes:
```css
:root  { --positive: #15803d; --negative: #e40014; }
.dark  { --positive: #4ade80; --negative: #ff6568; }
```

## 3. Typography

- **Inter** para tudo; **Geist Mono** para números de passos, códigos e (recomendado aqui) valores monetários com `tabular-nums`.
- Títulos sempre `font-bold` (700) com tracking negativo: display `-0.05em`, h2 `-0.04em`, h3 `-0.02em`.
- Tamanhos de título fluidos com `clamp()` (ver front matter) — escalam suavemente do mobile ao desktop.
- `text-balance` em todos os h1/h2.
- **Eyebrow** acima de cada h2 de seção: `text-sm font-semibold uppercase tracking-widest text-muted` (ex.: "FAQ", "MCP SERVER").
- Corpo: `text-base sm:text-lg leading-relaxed text-secondary`, largura máx. ~`max-w-xl`.
- Links inline: `underline underline-offset-4`, hover → `text-primary`.

## 4. Layout

- Container máximo `1440px`, gutter `px-4 sm:px-6`.
- Seções verticais com `.home-section { padding-block: var(--home-gap) }` — 2.5rem → 3.5rem (sm) → 4.5rem (lg).
- **Hero centralizado**: badge-pílula → h1 display → lead (`mt-5 max-w-xl`) → input-pílula (`max-w-[600px]`).
- Grids de cards: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4`.
- Seções de feature: duas colunas `md:grid-cols-2 gap-10 md:gap-12` — texto à esquerda, lista numerada à direita.
- Cabeçalho de seção com ação: `flex items-center justify-between mb-8` (h2 à esquerda, botão "Ver todos" à direita).
- Nav sticky: `sticky top-0 border-b border-border-subtle/60 bg-page/85 backdrop-blur-md`.

## 5. Elevation & Depth

Profundidade é **sutil e em camadas**, nunca dramática:
1. `--bg-page` (base) → `--bg-panel` (card) → `--bg-elevated` (controle).
2. Sombras de duas camadas: uma de contato (1–2px) + uma ambiente larga (24px blur) com alpha ≤ 8% no claro.
3. No escuro, a sombra fica mais densa e a separação vem principalmente da borda (`--card-border: #2e2e2e`).
4. Vidro: nav e pílulas usam fundo semitransparente + `backdrop-blur` (8–12px).
5. Footer com `inset 0 1px 0` (realce de luz na borda superior).

## 6. Shapes

| Elemento | Raio |
|---|---|
| Botões, inputs, tabs segmentadas, badges | `full` (pílula) |
| Cards de galeria | `lg` = 18px |
| Itens de FAQ / acordeão, contêineres grandes | `2xl` = 32px (Tailwind `rounded-2xl`) |
| Links de navegação | `rounded-md` |
| Chips numerados | círculo `size-6` |

Imagens de preview usam proporção `aspect-[1200/630]` com `object-cover`.

## 7. Components

**Botão primário** — `inline-flex items-center gap-2 rounded-full border border-transparent bg-primary text-page px-4 py-2 text-sm font-semibold hover:opacity-90 transition`

**Botão ghost** — mesmo shape, `border-transparent text-secondary hover:text-primary`

**Botão secundário/pílula de vidro** — `rounded-full border border-pill-border bg-pill-bg backdrop-blur-sm px-4 py-2 sm:px-5 sm:py-3 text-sm font-medium text-secondary hover:text-primary`

**Botão ícone** — círculo `border border-border-subtle bg-elevated`

**Foco (todos)** — `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-strong focus-visible:ring-offset-2 ring-offset-page`

**Input-pílula (prompt)** — `rounded-full px-4 py-2.5 sm:px-5 sm:py-3`, `background: var(--input-bg); border: 1px solid var(--input-border); box-shadow: var(--input-shadow)`. Botão de envio circular invertido à direita. Estado de carregando: pulso de anel (`0 0 0 4px` com 8% de `text-primary`) a cada 1.8s + faixa "sweep" horizontal.

**Tabs segmentadas** — contêiner pílula com botões `h-8 rounded-full px-3 text-xs font-semibold`; ativo = fundo `primary` + texto `page`; inativo = `text-muted hover:text-secondary`.

**Card de galeria** — `group block overflow-hidden rounded-lg border`, fundo `--bg-panel`, borda `--card-border`, sombra `--card-shadow`. Imagem no topo com `group-hover:scale-[1.03]` (350ms, `cubic-bezier(.23,1,.32,1)`). Corpo `px-4 py-3.5`: eyebrow categoria (`text-xs uppercase tracking-widest text-muted truncate`) → h3 (`group-hover:underline`) → descrição `text-sm text-muted line-clamp-2`.

**Lista numerada de passos** — `grid grid-cols-[2rem_1fr] gap-x-3`; número em `font-mono text-sm font-semibold tabular-nums text-muted` com zero à esquerda ("01").

**Badge "New"** — `rounded-full bg-primary text-page px-1.5 py-px text-[10px] uppercase tracking-[0.08em] font-semibold`.

**Acordeão (FAQ)** — item `rounded-2xl border border-border-subtle bg-panel`, botão `px-5 py-4 font-medium`. Abertura animando `grid-template-rows: 0fr → 1fr` (260ms, ease-out-expo) + resposta `opacity 0→1, translateY(-4px→0)`.

**Glow de destaque** — pseudo-elemento `::before` com `conic-gradient(from var(--angle), …accent-gradient)` mascarado para virar só uma borda de 1px, + `::after` borrado (`blur(12px)`), girando via `@property --angle` em 6s linear. Respeita `prefers-reduced-motion`.

**Fundo de grade** — `.grid-fade-top::before` com duas `linear-gradient` de 1px (`--grid-line`), `background-size: 220px 220px`, e `mask-image` que vai de opaco (0–25%) a transparente (100%).

## 8. Do's and Don'ts

**Do**
- Manter a paleta neutra; deixar a tipografia e o espaço fazerem a hierarquia.
- Usar tokens CSS para toda cor/sombra e testar os dois temas.
- Usar pílulas para controles interativos e raios generosos para superfícies.
- Animar só `opacity` e `transform`; durações 150–350ms; envolver loops em `prefers-reduced-motion`.
- Usar `tabular-nums` em qualquer número que se alinha em coluna (valores, datas, passos).
- Pausar animações decorativas fora da viewport (`animation-play-state: paused`).

**Don't**
- Não introduzir cor de marca saturada em botões ou fundos.
- Não usar o gradiente pastel como fundo sólido ou em mais de um elemento por tela.
- Não usar sombras escuras/duras nem `border-radius` pequeno (< 10px) em cards.
- Não usar tracking positivo em títulos, nem `font-weight` > 700.
- Não remover o anel de foco — `focus-visible` é obrigatório.
- Não colocar verde/vermelho de valor em áreas grandes; só no número ou ícone.
