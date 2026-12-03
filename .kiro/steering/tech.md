# Tech — Crypt Kit

## Stack

- **Vite 6 + React 19 + TypeScript 5.7.** Single-page app, hash routing
  (`#/`, `#/quest-log`, `#/crypt-shop`) — no router dependency.
- **Pure CSS.** One kit stylesheet (`kit/kit.css`) + one landing stylesheet
  (`src/index.css`). No CSS framework, no CSS-in-JS, no Tailwind.
- **Vitest 2** for unit tests of the pure logic modules.
- **Static hosting.** Build emits `dist/`; served from base path `/crypt-kit/`
  (`vite.config.ts`: `base: '/crypt-kit/'`). No server code.

## Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vite` | Dev server |
| `build` | `tsc -b && vite build` | Typecheck + production build |
| `test` | `vitest` | Unit tests (watch mode; use `--run` in CI/hooks) |
| `typecheck` | `tsc -b --noEmit` | Typecheck only |

## Conventions

- **TypeScript strict.** No `any` in new code; prefer explicit types for
  exported functions and component props.
- **Pure logic modules** (`apps/*/lib/*.ts`): no React, no DOM, no
  `localStorage`. They take plain data in and return plain data out, so Vitest
  can test them with zero setup.
- **Components** (`kit/components/`): one component per file, named exports
  re-exported from `kit/index.ts`. Props are plain objects; event handlers
  are passed in as props.
- **Styling**: components reference CSS custom properties (`--crypt-*`)
  defined from `kit/tokens.ts`. Never hard-code a colour in a component.
- **Persistence**: `localStorage` keys `crypt-kit-quests` and `crypt-kit-cart`.
  All `localStorage` access lives in the app components (never in `lib/`),
  guarded with try/catch — corrupt JSON falls back to seed / empty cart.
- **IDs**: `crypto.randomUUID()` with a `Date.now()`-based fallback for quest
  ids; product ids are stable slugs in `data/products.ts`.
- **English UI only.** No placeholder text, no lorem ipsum. No secrets, API
  keys, or tokens anywhere in source, config, or build output.

## Accessibility baseline

- Native `<button>`, `<input>`, `<select>`, `<table>` elements — no divs
  pretending to be controls.
- Every input has a bound `<label>`; every icon-only button has an
  `aria-label`.
- Status is never colour alone: badges and meters always carry text.
- Modals use `role="dialog"` + `aria-modal`, close on `Esc`, and move focus
  inside on open.
- Focus-visible outlines are defined in `kit.css` and must remain visible.

## Honest tooling note

- The Kiro CLI was **not** fully installed on the build VM (~1.8 GB, requires
  a Builder ID entrant). The `.kiro/` directory follows Kiro's spec-driven
  format; code was written by Muse following the spec.
- **No MCP server was connected during the build.** Context7 is listed in
  `.kiro/settings/mcp.json` as `disabled: true` (planned, not connected).
  Do not claim any MCP-assisted lookup or generation took place.
