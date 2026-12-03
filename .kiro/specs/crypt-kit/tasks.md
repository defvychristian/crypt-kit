# Crypt Kit — Tasks

> Kiroween 2026 · Skeleton Crew entry. Work top to bottom; each task is done
> only when its acceptance check passes. All boxes start unchecked.
>
> Honest build note: the Kiro CLI was not fully installed on the build VM and
> no MCP server was connected during the build. This spec is Kiro-format;
> the code is written by Muse following it. Do not claim Kiro generated code.

## Phase 1 — Repo & Tooling

- [x] 1. Confirm repo scaffold: `package.json` (React 19, Vite 6, TypeScript 5.7, Vitest 2), `vite.config.ts` with `base: '/crypt-kit/'`, `tsconfig.json`, `index.html`, `LICENSE` (MIT), root `README.md`, `.gitignore` (node_modules, dist — `.kiro` NOT ignored)
- [x] 2. Run `npm install` and verify `npm run dev` serves the Vite starter page with no errors
- [x] 3. Verify npm scripts exist and run: `dev`, `build` (`tsc -b && vite build`), `test`, `typecheck` (`tsc -b --noEmit`)

## Phase 2 — The Kit (`kit/`)

- [x] 4. Write `kit/tokens.ts`: bg `#0a0a12`, panel `#14101f`, panel-2 `#1c1530`, accent `#a6ff00`, amber `#ffb020`, danger `#ff4d5e`, purple `#8b5cf6`, text `#f2f0ff`, muted `#9b96b3`, radius `12px`, system font stack — exported as a typed object
- [x] 5. Write `kit/kit.css`: pure CSS only; mirror tokens as `--crypt-*` custom properties; base page styles (dark bg, text colour, focus-visible outlines); no framework, no CSS-in-JS
- [x] 6. Build `GhostButton` (`primary` / `ghost` / `danger` variants, hover glow) in `kit/components/GhostButton.tsx`
- [x] 7. Build `HauntedCard` (panel + title + corner ornaments) in `kit/components/HauntedCard.tsx`
- [x] 8. Build `FogModal` (fog overlay; closes via backdrop click, `Esc`, and close button; `role="dialog"`, `aria-modal`) in `kit/components/FogModal.tsx`
- [x] 9. Build `TombstoneTable` (tombstone-styled semantic `<table>`) in `kit/components/TombstoneTable.tsx`
- [x] 10. Build `CursedInput` (labelled text input, `label` bound via `htmlFor`) in `kit/components/CursedInput.tsx`
- [x] 11. Build `HauntedBadge` (pill; labels `CURSED` / `BANISHED` / `IN STOCK` / `LOW STOCK` / `SOLD OUT`) in `kit/components/HauntedBadge.tsx`
- [x] 12. Build `SpiritMeter` (labelled progress bar: percent + text label) in `kit/components/SpiritMeter.tsx`
- [x] 13. Build `Ghost` (inline SVG ghost; `tone` prop `white` / `pink` / `amber` / `blue` / `green` drives colour) in `kit/components/Ghost.tsx`
- [x] 14. Build `EmptyCrypt` (ghost + message + action button) in `kit/components/EmptyCrypt.tsx`
- [x] 15. Write `kit/index.ts` exporting all nine components (and tokens); verify `npm run typecheck` passes with the kit alone

## Phase 3 — App 1: Quest Log (`apps/quest-log/`)

- [x] 16. Write pure logic `apps/quest-log/lib/quests.ts`: types `Quest` / `Difficulty`, functions `addQuest`, `banishQuest` (toggle), `buryQuest` (remove), `filterQuests`, `questProgress` — no React, no DOM, no `localStorage`
- [x] 17. Write `apps/quest-log/quests.test.ts` (Vitest): add (incl. empty-title rejection), banish toggle both directions, bury (incl. unknown id no-op), all three filters, progress at 0/4, 1/4, 4/4 and empty list
- [x] 18. Build `QuestLogApp.tsx` UI using kit components only: add-quest form (`CursedInput` + difficulty select + primary `GhostButton`), quest list in `HauntedCard`s with difficulty + `BANISHED`/`CURSED` badges, filter group `All / Active / Banished` with per-status counts, `SpiritMeter` for % banished, `FogModal` confirm for Bury, `EmptyCrypt` when a filter has no quests
- [x] 19. Wire persistence: `localStorage` key `crypt-kit-quests`; seed the 4 specified quests on first run (attic cobwebs / mirror ghost / carnivorous plants active; Wi-Fi router banished); corrupt JSON falls back to seed
- [x] 20. Write `apps/quest-log/README.md` (what the app does, how to run, where the logic lives)

## Phase 4 — App 2: Crypt Shop (`apps/crypt-shop/`)

- [x] 21. Write `apps/crypt-shop/data/products.ts`: exactly the 8 specified products with name, category, price, stock (count; 0 = sold out), and one-line description
- [x] 22. Write pure logic `apps/crypt-shop/lib/shop.ts`: types `Product` / `CartLine`, functions `addToCart` (refuses out-of-stock), `removeFromCart`, `setQty` (clamps to ≥ 0, removes at 0), `cartTotal`, `cartCount`, `shippingProgress` ($50 threshold) — no React, no DOM, no `localStorage`
- [x] 23. Write `apps/crypt-shop/shop.test.ts` (Vitest): add (incl. increment + out-of-stock refusal), remove, setQty clamps, totals (incl. empty cart $0 / 0), shipping progress below / exactly at / above $50, removing a missing item
- [x] 24. Build `CryptShopApp.tsx` UI using kit components only: product grid in `HauntedCard`s with stock `HauntedBadge` and disabled "Sold out" button for Ectoplasm Jam, category filter `All / Potions / Relics / Pantry`, cart in `TombstoneTable` with qty steppers + remove, subtotal, `SpiritMeter` for free shipping at $50, checkout `FogModal` (name + short address via `CursedInput`) showing "Order summoned" and emptying the cart, `EmptyCrypt` for an empty cart
- [x] 25. Wire persistence: `localStorage` key `crypt-kit-cart`; unknown product ids in saved carts are dropped on load
- [x] 26. Write `apps/crypt-shop/README.md` (what the app does, how to run, where the logic lives)

## Phase 5 — Landing & Routing (`src/`)

- [x] 27. Build `src/App.tsx`: hash router for `#/` (landing), `#/quest-log`, `#/crypt-shop` (unknown hash falls back to landing); "Back to the Crypt" link on both app views
- [x] 28. Build the landing page: hero ("One haunted UI kit. Two working apps." + buttons to both apps, concept clear in 30 seconds), live gallery rendering every kit component with name + one-line description, one app card per app, footer with honest build note + MIT line
- [x] 29. Write `src/index.css` (landing-only page styles, using kit tokens) and wire `src/main.tsx` to import `kit.css`
- [x] 30. Verify responsive layout at mobile width (no horizontal overflow, no clipped controls) and keyboard-only navigation through both apps

## Phase 6 — Verification & Ship

- [x] 31. Run `npm run typecheck` — zero errors
- [x] 32. Run `npm test -- --run` — all Vitest tests pass
- [x] 33. Run `npm run build` — succeeds, emits static `dist/`; serve `dist/` locally and verify both hash routes load
- [x] 34. Run the kit-QC pass per `.kiro/agents/kit-qc.md`: component usage matrix (every component used ≥ 1 app; `HauntedCard`, `GhostButton`, `HauntedBadge`, `SpiritMeter` in both), modal close paths (backdrop / Esc / button), persistence across reload, mobile viewport, accessibility spot-check (labels, colour-plus-text status)
- [x] 35. Verify honesty + content rules: no placeholder/lorem ipsum in UI, all UI text English, no secret/API key/token anywhere, `.kiro/` committed (not in `.gitignore`), design.md honest-Kiro section intact
- [x] 36. Final README polish at repo root (kit, both apps, scripts, honest build note) and confirm the production build one last time before submit
