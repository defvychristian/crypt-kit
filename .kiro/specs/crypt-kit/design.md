# Crypt Kit — Design

> Kiroween 2026 · Skeleton Crew entry.
> One reusable haunted UI kit + two working apps built from that kit.

## 1. Overview

Crypt Kit is a single-page static site (Vite + React 19 + TypeScript, pure CSS)
that ships three things in one repo:

1. **The kit** (`kit/`) — design tokens, one stylesheet, and nine reusable
   components. This is the deliverable a judge can reuse.
2. **Quest Log** (`apps/quest-log/`) — a haunted task manager built only from
   kit components.
3. **Crypt Shop** (`apps/crypt-shop/`) — a haunted shop built only from the
   same kit components.

The landing page (`src/`) explains the idea in under 30 seconds — *one kit,
two apps* — shows a live gallery of every kit component, and links to both
apps via hash routes (`#/quest-log`, `#/crypt-shop`). There is no backend, no
login, no API key, and no network call at runtime. State that must survive a
reload lives in `localStorage` only.

## 2. Honest Kiro Account

This section is part of the design and must not be contradicted anywhere in
the repo, the README, or the Devpost submission:

- The **Kiro CLI was NOT fully installed** on the build VM (~1.8 GB download,
  requires a Builder ID entrant). The project was therefore built
  **Kiro-format, not Kiro-generated**: the `.kiro/` directory (specs, steering,
  hooks, agents, settings) follows Kiro's spec-driven layout, and the code was
  written by Muse following that spec.
- **No MCP server was connected during the build.** Context7 is recorded in
  `.kiro/settings/mcp.json` as `disabled: true` with an explicit
  planned-not-connected note. No documentation lookup, code generation, or
  tooling was performed through any MCP server.
- Nothing in this repo claims Kiro generated any code. The honest claim is:
  *spec-driven development in Kiro format, implemented by Muse*.

## 3. Architecture

```
crypt-kit/
├── index.html                  # Vite entry, base /crypt-kit/
├── package.json                # scripts: dev / build / test / typecheck
├── vite.config.ts              # base: '/crypt-kit/'
├── tsconfig.json
├── LICENSE                     # MIT
├── README.md
├── .gitignore                  # node_modules, dist — .kiro is COMMITTED
├── .kiro/                      # Kiro-format spec, steering, hooks, agents
│   ├── specs/crypt-kit/        # requirements.md / design.md / tasks.md
│   ├── steering/               # product.md / tech.md / structure.md
│   ├── hooks/on-save.json      # typecheck + vitest on save
│   ├── settings/mcp.json       # Context7 planned, NOT connected
│   └── agents/kit-qc.md        # QC agent brief
├── kit/                        # THE TEMPLATE (reusable, app-agnostic)
│   ├── tokens.ts               # single source of truth for colours/radius/font
│   ├── kit.css                 # pure CSS, all kit visuals, no framework
│   ├── components/             # GhostButton, HauntedCard, FogModal,
│   │                           # TombstoneTable, CursedInput, HauntedBadge,
│   │                           # SpiritMeter, Ghost (SVG), EmptyCrypt
│   └── index.ts                # public exports only
├── apps/
│   ├── quest-log/              # App 1
│   │   ├── QuestLogApp.tsx     # UI only; all logic delegated to lib/
│   │   ├── lib/quests.ts       # pure functions (add/banish/bury/filter/progress)
│   │   ├── quests.test.ts      # Vitest unit tests
│   │   └── README.md
│   └── crypt-shop/             # App 2
│       ├── CryptShopApp.tsx    # UI only; all logic delegated to lib/
│       ├── lib/shop.ts         # pure cart functions
│       ├── data/products.ts    # the 8-product seed catalogue
│       ├── shop.test.ts        # Vitest unit tests
│       └── README.md
└── src/                        # landing + hash router
    ├── App.tsx                 # routes #/ | #/quest-log | #/crypt-shop
    ├── index.css               # landing-only page styles (uses kit tokens)
    └── main.tsx                # React entry, imports kit.css
```

### Dependency rules (enforced by review, not by tooling)

- `kit/` imports **nothing** from `apps/` or `src/`. It depends only on React
  and its own `tokens.ts` / `kit.css`.
- `apps/*` import UI **only** from `kit/` (via `kit/index.ts`). They never
  re-implement a button, card, badge, modal, table, input, meter, or empty
  state with local styling.
- `apps/*/lib/*` import **nothing** from React, the DOM, or `localStorage`.
  They are pure functions over plain data, which is what makes them
  unit-testable in isolation.
- `src/App.tsx` imports the two app components and the kit for the landing
  gallery; it owns routing and nothing else.

## 4. Data Flow

### Quest Log

```
user action ──▶ QuestLogApp.tsx (React state)
        │            │  delegates to lib/quests.ts (pure)
        │            ▼
        │      new Quest[] ──▶ useEffect ──▶ localStorage["crypt-kit-quests"]
        │            ▲
        └──── load on mount (seed 4 quests if key absent) ────┘
```

- `Quest = { id: string; title: string; difficulty: Difficulty; status: "active" | "banished" }`
- `Difficulty = "Minor Haunting" | "Poltergeist" | "Full Possession"`.
- `banishQuest` toggles status; `buryQuest` removes; `filterQuests` filters by
  `all | active | banished`; `questProgress` returns `{ total, banished, percent }`.
- The `SpiritMeter` reads `questProgress` directly: percent banished, label
  e.g. `"3 of 4 quests banished"`.

### Crypt Shop

```
user action ──▶ CryptShopApp.tsx (React state: cart: CartLine[])
        │            │  delegates to lib/shop.ts (pure)
        │            ▼
        │      new CartLine[] ──▶ useEffect ──▶ localStorage["crypt-kit-cart"]
        │            ▲
        └──── load on mount (empty cart if key absent) ────┘
```

- `Product = { id, name, category: "Potions" | "Relics" | "Pantry", price: number, stock: number, description: string }` — `stock` is a count (0 = sold out, ≤ 3 = low stock); a single numeric field is the clamp source for cart quantities, so no second stock field is needed.
- `CartLine = { productId: string; qty: number }`.
- `addToCart` refuses out-of-stock products (returns the cart unchanged);
  `setQty` clamps to ≥ 0 and removes the line at 0; `removeFromCart` drops the
  line; `cartTotal` and `cartCount` derive from lines + catalogue;
  `shippingProgress(subtotal)` returns `{ percent, remaining }` against the
  $50 free-shipping threshold.
- Checkout is UI-only: a `FogModal` collects name + short address, shows
  "Order summoned", then clears the cart. No order is transmitted anywhere.

### Routing

Hash routing, no router dependency. `App.tsx` reads `window.location.hash`
on mount and on `hashchange`:

| Hash | View |
| --- | --- |
| `#/` or empty | Landing (hero + kit gallery + app cards) |
| `#/quest-log` | Quest Log |
| `#/crypt-shop` | Crypt Shop |

Unknown hashes fall back to the landing. Each app view includes a "Back to
the Crypt" link to `#/`.

## 5. The Kit in Detail

### Tokens (`kit/tokens.ts`)

```ts
bg #0a0a12 · panel #14101f · panel-2 #1c1530
accent (phosphor-green) #a6ff00 · amber #ffb020
danger #ff4d5e · purple #8b5cf6
text #f2f0ff · muted #9b96b3
radius 12px · font: system stack
```

Tokens are exported as a typed object and mirrored as CSS custom properties
in `kit.css`, so components reference `var(--crypt-*)` and never hard-code a
colour. The accent-on-dark pairing (`#a6ff00` on `#0a0a12` / `#14101f`) and
text-on-panel (`#f2f0ff` on `#14101f`) are the contrast-checked pairs used for
body text and primary actions.

### Components (`kit/components/`, exported from `kit/index.ts`)

| Component | Behaviour |
| --- | --- |
| `GhostButton` | Variants `primary` (accent bg, dark text), `ghost` (outline), `danger` (danger outline/text). Hover = glow (`box-shadow` in accent/danger). Renders a native `<button>`. |
| `HauntedCard` | Panel surface, title slot, corner ornaments (CSS `::before`/`::after` flourishes). The standard container for both apps. |
| `FogModal` | Fixed overlay with a fog gradient + blur. Closes on backdrop click, `Esc` key, and its close button. Focus moves into the modal on open; `role="dialog"` + `aria-modal`. |
| `TombstoneTable` | Semantic `<table>` with a tombstone-styled header row and rows; used for the cart in Crypt Shop and the quest list can reuse its row styling. |
| `CursedInput` | Labelled text input (`<label>` bound by `htmlFor`); used for quest title, checkout name/address. |
| `HauntedBadge` | Pill status label. Labels: `CURSED`, `BANISHED`, `IN STOCK`, `LOW STOCK`, `SOLD OUT`. Colour is always paired with text, never colour alone. |
| `SpiritMeter` | Labelled `<progress>`-style bar: percent + text label (e.g. `"75% — 3 of 4 banished"`, `"$36 of $50 to free shipping"`). |
| `Ghost` | Inline SVG ghost; `tone` prop (`white` / `pink` / `amber` / `blue` / `green`) drives its colour and is always accompanied by adjacent text. |
| `EmptyCrypt` | Empty state: ghost + message + action button. Used when the quest list is empty for a filter, and when the cart is empty. |

### Component usage matrix (REQ-22)

| Component | Quest Log | Crypt Shop |
| --- | --- | --- |
| GhostButton | add / banish / bury | add to cart / qty / checkout |
| HauntedCard | quest list + add-quest card | product cards + cart card |
| FogModal | bury confirmation | checkout form + "Order summoned" |
| TombstoneTable | — (quest list uses HauntedCard rows) | cart lines |
| CursedInput | quest title input | checkout name + address |
| HauntedBadge | difficulty + BANISHED/CURSED | IN STOCK / LOW STOCK / SOLD OUT |
| SpiritMeter | % banished | free-shipping progress to $50 |
| Ghost | empty state + difficulty icon | empty cart + low-stock icon |
| EmptyCrypt | no quests for filter | empty cart |

Every component is used by at least one app; `HauntedCard`, `GhostButton`,
`HauntedBadge`, and `SpiritMeter` are used by both.

## 6. App 1 — Quest Log (detail)

- **Add quest:** `CursedInput` for the title + a difficulty select
  (`Minor Haunting` / `Poltergeist` / `Full Possession`) + primary
  `GhostButton` ("Summon Quest"). Empty titles are rejected with an inline
  message, not a silent no-op.
- **Banish:** per-quest ghost-variant button toggles `active ⇄ banished`;
  banished quests render struck-through with a `BANISHED` badge.
- **Bury:** per-quest danger button opens a `FogModal` ("Bury this quest
  forever?") — removal happens only on confirm.
- **Filters:** `All / Active / Banished` as a button group; counts per status
  shown next to each filter.
- **Progress:** `SpiritMeter` from `questProgress` (percent banished).
- **Seed data (first run only):** "Sweep the cobwebs from the attic"
  (Minor Haunting, active); "Convince the ghost in the mirror to stop waving"
  (Poltergeist, active); "Water the carnivorous plants" (Minor Haunting,
  active); "Exorcise the Wi-Fi router" (Full Possession, banished).
- **Persistence:** `localStorage` key `crypt-kit-quests`; load on mount, save
  on every change; corrupt JSON falls back to the seed.

## 7. App 2 — Crypt Shop (detail)

- **Catalogue** (`data/products.ts`, exactly 8 products): Bottled Fog
  (Potions, $12, in stock); Cursed Candle (Relics, $18, in stock); Ghost
  Pepper Sauce (Pantry, $9, in stock); Haunted Mirror (Relics, $45, low stock,
  3 left); Witch's Broom (slightly used) (Relics, $32, in stock); Ectoplasm
  Jam (Pantry, $7, out of stock); Coffin Coffee (dark roast) (Pantry, $14, in
  stock); Séance Board (Relics, $27, in stock). Each has a one-line
  description; prices are whole USD.
- **Filters:** `All / Potions / Relics / Pantry` as a button group.
- **Product card:** `HauntedCard` with name, one-line description, price,
  stock `HauntedBadge`, and an add button — disabled with the text
  "Sold out" for out-of-stock products.
- **Cart:** `TombstoneTable` rows (product, qty stepper, line total, remove);
  subtotal below; `SpiritMeter` toward free shipping at $50
  (`"$X of $50 — $Y away from free shipping"` / `"Free shipping unlocked"`).
- **Checkout:** `FogModal` with `CursedInput` name + short address; submit
  shows "Order summoned" and empties the cart (persisted empty).
- **Persistence:** `localStorage` key `crypt-kit-cart`; cart lines reference
  product ids, so a catalogue change never corrupts a saved cart (unknown ids
  are dropped on load).

## 8. Landing Page (detail)

- **Hero:** name "Crypt Kit", one-line promise ("One haunted UI kit. Two
  working apps."), and two primary buttons to `#/quest-log` and
  `#/crypt-shop`. A reader must understand the concept within 30 seconds.
- **Kit gallery:** every kit component rendered live with its name and a
  one-line description — this is the proof the kit is real and reusable.
- **App cards:** one `HauntedCard` per app with what it does and a
  "Enter" button to its hash route.
- **Footer:** honest build note (Kiro-format spec, implemented by Muse, no
  MCP connected) + MIT licence line.

## 9. Testing Strategy

- **Unit (Vitest, required):** `apps/quest-log/quests.test.ts` covers
  `addQuest` (adds active quest, rejects empty title), `banishQuest` (toggle
  both directions), `buryQuest` (removes, no-op on unknown id),
  `filterQuests` (all three filters), `questProgress` (0/4, 1/4, 4/4, empty
  list = 0%). `apps/crypt-shop/shop.test.ts` covers `addToCart` (adds,
  increments, refuses out-of-stock), `removeFromCart`, `setQty` (clamp to 0
  removes, negative clamps), `cartTotal` / `cartCount` (including empty cart =
  $0 / 0), `shippingProgress` (below $50, exactly $50, above $50).
- **Typecheck:** `npm run typecheck` (`tsc -b --noEmit`) on every save via the
  on-save hook, and as part of `npm run build`.
- **Manual QC:** the `kit-qc` agent brief (`.kiro/agents/kit-qc.md`) runs a
  visual + interaction pass: both hash routes, all filters, modal close paths
  (backdrop / Esc / button), persistence across reload, mobile viewport, and
  keyboard-only navigation.

## 10. Non-Goals

- No backend, database, auth, or user accounts.
- No network requests at runtime (no fonts, no CDN, no analytics).
- No payments — checkout is a simulated confirmation only.
- No new kit components beyond the nine listed; if an app needs a visual it
  does not have, the kit gains a component first, the app never improvises
  one locally.
