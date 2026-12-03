# Crypt Kit — Requirements

> Kiroween 2026 · Skeleton Crew entry.
> One reusable haunted UI kit + two working apps built from that kit, in a single
> Vite + React + TypeScript repo. Pure CSS. Static site. No backend, no login,
> no API key, no secrets.
>
> **Honest Kiro account (do not contradict anywhere in this repo):** the Kiro CLI
> was NOT fully installed on the build VM (~1.8 GB, requires a Builder ID
> entrant); NO MCP server was connected during the build (Context7 is
> planned-not-connected); the code was written by Muse following this
> Kiro-format spec. Kiro did not generate any code in this project.

## Glossary

- **Kit** — the reusable UI template in `kit/` (design tokens, CSS, components).
- **Quest Log** — App 1, a haunted task manager in `apps/quest-log/`.
- **Crypt Shop** — App 2, a haunted shop in `apps/crypt-shop/`.
- **Landing** — the root app in `src/` that explains the kit and links to both apps.
- **Banish** — marking a quest complete. **Bury** — deleting a quest.

## 1. Repository & Build

- **REQ-1:** WHEN the repository is cloned THEN `npm install` SHALL install all
  dependencies with no network call to any paid service and no API key.
- **REQ-2:** WHEN `npm run dev` is executed THEN the Vite dev server SHALL start
  and serve the landing page.
- **REQ-3:** WHEN `npm run build` is executed THEN `tsc -b && vite build` SHALL
  succeed with zero TypeScript errors and emit a static `dist/` directory.
- **REQ-4:** WHEN `npm run typecheck` is executed THEN `tsc -b --noEmit` SHALL
  report zero errors.
- **REQ-5:** WHEN `npm test` is executed THEN Vitest SHALL run the unit tests for
  `apps/quest-log/lib/quests.ts` and `apps/crypt-shop/lib/shop.ts` and all tests
  SHALL pass.
- **REQ-6:** WHEN the site is deployed THEN it SHALL be served as a static site
  from base path `/crypt-kit/` with no server-side code.
- **REQ-7:** WHEN the repository is inspected THEN `.gitignore` SHALL exclude
  `node_modules/` and `dist/` and SHALL NOT exclude `.kiro/`.
- **REQ-8:** WHEN the repository is inspected THEN it SHALL contain an MIT
  `LICENSE` file and a root `README.md` describing the kit, both apps, and how
  to run them.

## 2. Design Tokens & Styling

- **REQ-9:** WHEN the kit is used THEN all styling SHALL come from the single
  token set in `kit/tokens.ts` and the single stylesheet `kit/kit.css` (pure
  CSS, no CSS framework, no CSS-in-JS).
- **REQ-10:** WHEN the tokens are read THEN they SHALL define exactly: background
  `#0a0a12`, panel `#14101f`, panel-2 `#1c1530`, accent phosphor-green `#a6ff00`,
  amber `#ffb020`, danger `#ff4d5e`, purple `#8b5cf6`, text `#f2f0ff`, muted
  `#9b96b3`, corner radius `12px`, and a system font stack.
- **REQ-11:** WHEN either app renders THEN it SHALL use the shared kit components
  and tokens and SHALL NOT duplicate kit styling inline or in a per-app
  stylesheet that re-implements kit visuals.

## 3. Kit Components

- **REQ-12:** WHEN the kit is imported THEN `kit/index.ts` SHALL publicly export
  `GhostButton`, `HauntedCard`, `FogModal`, `TombstoneTable`, `CursedInput`,
  `HauntedBadge`, `SpiritMeter`, `Ghost`, and `EmptyCrypt`.
- **REQ-13:** WHEN `GhostButton` renders THEN it SHALL support variants `primary`
  (accent background), `ghost` (outline), and `danger`, and its hover state
  SHALL show a glow.
- **REQ-14:** WHEN `HauntedCard` renders THEN it SHALL render a panel surface with
  a title and corner ornaments.
- **REQ-15:** WHEN `FogModal` is open THEN it SHALL render a fog overlay and SHALL
  close via backdrop click, the `Esc` key, and its close button.
- **REQ-16:** WHEN `TombstoneTable` renders THEN it SHALL render a tombstone-styled
  table with a header row and data rows.
- **REQ-17:** WHEN `CursedInput` renders THEN it SHALL render a labelled text
  input.
- **REQ-18:** WHEN `HauntedBadge` renders THEN it SHALL render a pill status label
  and SHALL support at least the labels `CURSED`, `BANISHED`, `IN STOCK`,
  `LOW STOCK`, and `SOLD OUT`.
- **REQ-19:** WHEN `SpiritMeter` renders THEN it SHALL render a labelled progress
  bar showing a percentage and a text label.
- **REQ-20:** WHEN `Ghost` renders THEN it SHALL render an inline SVG ghost whose
  colour follows the supplied tone (`white` / `pink` / `amber` / `blue` / `green`).
- **REQ-21:** WHEN `EmptyCrypt` renders THEN it SHALL render an empty state with a
  ghost, a message, and an action.
- **REQ-22:** WHEN the two apps are audited THEN every kit component SHALL be used
  by at least one app, and `HauntedCard`, `GhostButton`, `HauntedBadge`, and
  `SpiritMeter` SHALL be used by BOTH apps.

## 4. Landing Page & Routing

- **REQ-23:** WHEN the site loads at `#/` THEN the landing page SHALL explain
  within 30 seconds of reading that this is one kit with two apps, and SHALL
  show a hero, a gallery of kit components, and a card for each app.
- **REQ-24:** WHEN the URL hash is `#/quest-log` THEN the Quest Log app SHALL
  render; WHEN the hash is `#/crypt-shop` THEN the Crypt Shop app SHALL render;
  WHEN the hash is `#/` or empty THEN the landing SHALL render.
- **REQ-25:** WHEN the site is viewed on a mobile viewport THEN the layout SHALL
  remain usable with no horizontal overflow and no clipped controls.

## 5. App 1 — Quest Log

- **REQ-26:** WHEN a user adds a quest THEN the form SHALL accept a title and a
  difficulty of `Minor Haunting`, `Poltergeist`, or `Full Possession`, and the
  new quest SHALL start as active.
- **REQ-27:** WHEN a user banishes a quest THEN its status SHALL toggle to
  `banished`; WHEN a user banishes a banished quest THEN it SHALL return to
  active.
- **REQ-28:** WHEN a user buries a quest THEN a `FogModal` confirmation SHALL
  appear first and the quest SHALL be removed only after confirmation.
- **REQ-29:** WHEN the filter is `All`, `Active`, or `Banished` THEN only quests
  matching that filter SHALL be listed.
- **REQ-30:** WHEN quests exist THEN a `SpiritMeter` SHALL show the percentage of
  banished quests and counts per status SHALL be visible.
- **REQ-31:** WHEN quests change THEN they SHALL persist to `localStorage` under
  the key `crypt-kit-quests` and SHALL be restored on reload.
- **REQ-32:** WHEN no saved quests exist THEN the app SHALL seed exactly these
  four quests: "Sweep the cobwebs from the attic" (`Minor Haunting`, active);
  "Convince the ghost in the mirror to stop waving" (`Poltergeist`, active);
  "Water the carnivorous plants" (`Minor Haunting`, active); "Exorcise the
  Wi-Fi router" (`Full Possession`, banished).
- **REQ-33:** WHEN `apps/quest-log/lib/quests.ts` is tested THEN the pure functions
  `addQuest`, `banishQuest` (toggle), `buryQuest` (remove), `filterQuests`, and
  `questProgress` SHALL be unit-tested with no DOM, no React, and no
  `localStorage` involved.

## 6. App 2 — Crypt Shop

- **REQ-34:** WHEN the shop loads THEN it SHALL display a grid of exactly these
  8 products (name, category, price in USD, stock, one-line description):
  Bottled Fog / Potions / $12 / in stock; Cursed Candle / Relics / $18 / in
  stock; Ghost Pepper Sauce / Pantry / $9 / in stock; Haunted Mirror / Relics /
  $45 / low stock (3 left); Witch's Broom (slightly used) / Relics / $32 / in
  stock; Ectoplasm Jam / Pantry / $7 / out of stock; Coffin Coffee (dark roast)
  / Pantry / $14 / in stock; Séance Board / Relics / $27 / in stock.
- **REQ-35:** WHEN the category filter is `All`, `Potions`, `Relics`, or `Pantry`
  THEN only products in that category SHALL be shown.
- **REQ-36:** WHEN a user adds a product to the cart THEN the cart SHALL gain one
  unit of it; WHEN the user changes quantity or removes a line THEN the cart
  SHALL update, with cart lines rendered in a `TombstoneTable`.
- **REQ-37:** WHEN the cart is non-empty THEN a subtotal SHALL be shown.
- **REQ-38:** WHEN the cart subtotal changes THEN a `SpiritMeter` SHALL show
  progress toward free shipping at $50.
- **REQ-39:** WHEN a user checks out THEN a `FogModal` SHALL collect a name and a
  short address, and on submit SHALL show the confirmation "Order summoned"
  and empty the cart.
- **REQ-40:** WHEN a product is out of stock THEN it SHALL NOT be addable to the
  cart and its add control SHALL be disabled with a visible reason.
- **REQ-41:** WHEN the cart changes THEN it SHALL persist to `localStorage` under
  the key `crypt-kit-cart` and SHALL be restored on reload.
- **REQ-42:** WHEN `apps/crypt-shop/lib/shop.ts` is tested THEN the pure functions
  `addToCart`, `removeFromCart`, `setQty`, `cartTotal`, `cartCount`, and
  `shippingProgress` SHALL be unit-tested with no DOM, no React, and no
  `localStorage` involved.

## 7. Content, Accessibility & Honesty

- **REQ-43:** WHEN any screen renders THEN all user-facing UI text SHALL be in
  English, with no placeholder text and no lorem ipsum anywhere in the UI.
- **REQ-44:** WHEN the site is inspected THEN it SHALL contain no secret, API
  key, token, or credential in source, config, or built output.
- **REQ-45:** WHEN a control conveys meaning THEN it SHALL have an accessible
  label, and severity or stock status SHALL NOT be conveyed by colour alone
  (text labels accompany colour).
- **REQ-46:** WHEN text is rendered on a panel THEN the text/background contrast
  SHALL meet basic legibility (body text at least 4.5:1 against its background
  for the token pairs used).
- **REQ-47:** WHEN the unit tests run THEN they SHALL cover add, remove, toggle,
  totals, the $50 free-shipping threshold, and edge cases (empty cart, empty
  quest list, zero quantity, removing a missing item) for both `quests.ts` and
  `shop.ts`.
- **REQ-48:** WHEN the spec, design, or README describes the build process THEN
  it SHALL state honestly that the Kiro CLI was not fully installed on the
  build VM, no MCP server was connected during the build, and the code was
  written by Muse following this Kiro-format spec — and SHALL NOT claim Kiro
  generated any code.
