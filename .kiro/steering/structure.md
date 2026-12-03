# Structure — Crypt Kit

## Repository layout

```
crypt-kit/
├── index.html                  # Vite entry, base /crypt-kit/
├── package.json                # scripts: dev / build / test / typecheck
├── vite.config.ts              # base: '/crypt-kit/'
├── tsconfig.json
├── LICENSE                     # MIT
├── README.md                   # kit + both apps + how to run + honest note
├── .gitignore                  # node_modules, dist — .kiro is COMMITTED
├── .kiro/
│   ├── specs/crypt-kit/        # requirements.md / design.md / tasks.md
│   ├── steering/               # product.md / tech.md / structure.md
│   ├── hooks/on-save.json      # typecheck + vitest on save
│   ├── settings/mcp.json       # Context7 planned, NOT connected
│   └── agents/kit-qc.md        # QC agent brief
├── kit/                        # THE TEMPLATE — reusable, app-agnostic
│   ├── tokens.ts               # design tokens (single source of truth)
│   ├── kit.css                 # pure CSS for all kit components
│   ├── components/             # one component per file
│   │   ├── GhostButton.tsx
│   │   ├── HauntedCard.tsx
│   │   ├── FogModal.tsx
│   │   ├── TombstoneTable.tsx
│   │   ├── CursedInput.tsx
│   │   ├── HauntedBadge.tsx
│   │   ├── SpiritMeter.tsx
│   │   ├── Ghost.tsx
│   │   └── EmptyCrypt.tsx
│   └── index.ts                # public exports only
├── apps/
│   ├── quest-log/              # App 1 — haunted task manager
│   │   ├── QuestLogApp.tsx     # UI only
│   │   ├── lib/quests.ts       # pure logic
│   │   ├── quests.test.ts      # Vitest unit tests
│   │   └── README.md
│   └── crypt-shop/             # App 2 — haunted shop
│       ├── CryptShopApp.tsx    # UI only
│       ├── lib/shop.ts         # pure cart logic
│       ├── data/products.ts    # 8-product seed catalogue
│       ├── shop.test.ts        # Vitest unit tests
│       └── README.md
└── src/                        # landing + hash router
    ├── App.tsx                 # routes #/ | #/quest-log | #/crypt-shop
    ├── index.css               # landing-only page styles
    └── main.tsx                # React entry, imports kit.css
```

## Dependency rules

- `kit/` → depends only on React + its own tokens/CSS. It must never import
  from `apps/` or `src/`.
- `apps/*` → import UI only from `kit/` (via `kit/index.ts`). Never duplicate
  kit styling in an app file.
- `apps/*/lib/*` → import nothing from React, the DOM, or `localStorage`.
  Pure functions only.
- `apps/*/data/*` → static seed data only.
- `src/` → owns routing + landing; imports the two app components and the
  kit for the gallery.

## File naming

- Components: `PascalCase.tsx`, one per file, matching the export name.
- Pure logic: lowercase `quests.ts`, `shop.ts` under `lib/`.
- Tests: colocated with the module they test (`quests.test.ts`,
  `shop.test.ts`).
- Styles: `kit.css` (kit), `index.css` (landing). No per-component CSS files.

## Where things go

| New thing | Location |
| --- | --- |
| New reusable visual | `kit/components/` + export in `kit/index.ts` + style in `kit/kit.css` |
| New colour / spacing value | `kit/tokens.ts` first, then `kit.css` |
| New quest/cart rule | `apps/*/lib/*.ts` + test in `*.test.ts` |
| New product | `apps/crypt-shop/data/products.ts` |
| New route | `src/App.tsx` (hash route) |
| New spec / decision | `.kiro/specs/crypt-kit/` (requirements → design → tasks) |
