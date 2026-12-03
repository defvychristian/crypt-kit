# Product — Crypt Kit

## What it is

Crypt Kit is one reusable haunted UI kit plus two working apps built from
that kit, in a single static repo. It is a Kiroween 2026 Skeleton Crew entry.

- **The kit** (`kit/`): design tokens, one pure-CSS stylesheet, and nine
  reusable components — `GhostButton`, `HauntedCard`, `FogModal`,
  `TombstoneTable`, `CursedInput`, `HauntedBadge`, `SpiritMeter`, `Ghost`
  (SVG), `EmptyCrypt`.
- **Quest Log** (`apps/quest-log/`): a haunted task manager. Add quests with a
  difficulty, banish them when done, bury them (with confirmation) when
  finished with them forever.
- **Crypt Shop** (`apps/crypt-shop/`): a haunted shop. Eight cursed products,
  category filters, a cart, free-shipping progress, and a simulated checkout.

## Who it is for

- **Hackathon judges**: the landing page must prove the concept in 30 seconds —
  one kit, two apps, both visibly built from the same components.
- **Developers who want the kit**: the kit is app-agnostic. `kit/` imports
  nothing from the apps; copy it into another project and it works.
- **Players / users**: both apps are genuinely usable — quests and carts
  persist in `localStorage`, everything works offline after load.

## What it is NOT

- Not a backend, not a store with real payments, not a SaaS. Checkout is a
  simulated confirmation ("Order summoned"). No accounts, no login, no API
  keys, no secrets, no network calls at runtime.
- Not a component library with docs and no proof. Every component is proven
  by being used in at least one real app; four of them are used by both.

## Product principles

1. **One kit, no duplicates.** If a visual exists in the kit, apps use it.
   Apps never re-implement kit styling locally.
2. **Prove it in the open.** The landing page renders every kit component
   live — a gallery, not a screenshot.
3. **Pure logic, tested.** All quest and cart rules live in framework-free
   pure functions with Vitest coverage.
4. **Honest about the build.** Kiro CLI was not fully installed on the build
   VM and no MCP server was connected. This repo is Kiro-format spec-driven
   development, implemented by Muse. Never claim Kiro generated code.

## Success criteria

- A visitor understands "one kit, two apps" within 30 seconds of the landing.
- Both apps are fully usable end-to-end (add/banish/bury; browse/cart/checkout).
- `npm run build` succeeds; `npm test` passes; `npm run typecheck` is clean.
- Every kit component is used by ≥ 1 app; `HauntedCard`, `GhostButton`,
  `HauntedBadge`, `SpiritMeter` are used by both.
- The site works on mobile and is navigable by keyboard.
