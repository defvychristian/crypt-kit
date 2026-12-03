# Crypt Kit — One Haunted UI Kit, Two Working Apps

**Kiroween 2026 · Skeleton Crew entry** — by Defvy Christian Permana (solo).

Crypt Kit is a reusable haunted design system with two real apps built on it.
Same tokens, same components, completely different jobs — that is the whole
point of a skeleton.

- **The kit** (`kit/`) — design tokens + 9 components: `GhostButton`,
  `HauntedCard`, `FogModal`, `TombstoneTable`, `CursedInput` / `CursedSelect`,
  `HauntedBadge`, `SpiritMeter`, `Ghost`, `EmptyCrypt`.
- **Quest Log** (`apps/quest-log/`) — a haunted task manager. Chores are quests;
  finishing one banishes its ghost. Add / banish / bury, filter, progress meter,
  localStorage persistence, 4 seeded quests.
- **Crypt Shop** (`apps/crypt-shop/`) — a haunted store. 8 products, category
  filter, working cart with quantities, free-shipping meter at $50, FogModal
  checkout, localStorage persistence.

Live demo: https://defvychristian.github.io/crypt-kit/
(`#/` landing, `#/quest-log`, `#/crypt-shop`)

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # tsc + vite build → static dist/
npm test         # Vitest, 27 tests
npm run typecheck
```

Static site, no backend, no login, no API key. Everything runs in the browser;
the only persistence is the user's own `localStorage`.

## Structure

```
crypt-kit/
├── kit/                  ← the reusable template
│   ├── tokens.ts         ← colours, radii, shadows
│   ├── kit.css           ← all kit styles
│   ├── index.ts          ← public exports (the only import surface)
│   └── components/       ← the 9 components
├── apps/
│   ├── quest-log/        ← App 1: haunted task manager
│   └── crypt-shop/       ← App 2: haunted shop
├── src/                  ← landing page + hash router
├── .kiro/                ← Kiro spec, steering, hooks, settings (NOT gitignored)
├── index.html
├── package.json
└── LICENSE               ← MIT
```

Dependency rule: apps import **only** from `kit/` (the public exports in
`kit/index.ts`). No app copies kit styles. Each app owns its own state, its own
pure logic module (`lib/quests.ts`, `lib/shop.ts`), and its own tests.

## How Kiro was used (honest)

Built with spec-driven development in the Kiro format. The spec in
`.kiro/specs/crypt-kit/` (`requirements.md` in EARS style, `design.md`,
`tasks.md`) was written **before** implementation, and the implementation
follows `tasks.md`. Steering docs in `.kiro/steering/` fixed the product voice,
stack and repo layout; a hook in `.kiro/hooks/on-save.json` runs typecheck +
tests on save.

Honest limits: the full Kiro CLI (~1.8 GB package) was **not** installed in the
build VM and no Builder ID login was performed there. **No MCP server was
connected** during this build, so no MCP calls were made; `.kiro/settings/mcp.json`
records Context7 as planned-not-connected. The code was written by Muse (the
building agent) following the Kiro-format spec. What is demonstrated is the Kiro
spec-driven workflow itself: numbered requirements, design-before-code, task
checklist, steering, and hooks — all real artefacts in the repo under `.kiro/`.

## License

MIT — see `LICENSE`.
