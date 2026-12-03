# Quest Log — App 1 built on Crypt Kit

A haunted task manager. Chores are quests; finishing one banishes its ghost.

## What it does

- **Summon a quest** — title + difficulty (Minor Haunting / Poltergeist / Full Possession).
- **Banish it** — completing a quest banishes its ghost; banished quests can be restored.
- **Bury it** — delete, with a FogModal confirmation.
- **Filter** — All / Active / Banished, with live counts.
- **SpiritMeter** — banishing progress (banished / total).
- **Persists** in `localStorage` (`crypt-kit-quests`). Ships with 4 seeded quests, 1 already banished.

## Kit components used

`HauntedCard`, `GhostButton`, `CursedInput`, `CursedSelect`, `HauntedBadge`,
`SpiritMeter`, `FogModal`, `Ghost`, `EmptyCrypt` — everything visual comes from
`kit/`. The only code in this folder is app state + the pure logic in `lib/quests.ts`.

## Logic

`lib/quests.ts` is pure: `createQuest`, `addQuest`, `banishQuest`, `buryQuest`,
`filterQuests`, `questProgress`. No DOM, no storage — covered by `quests.test.ts`
(Vitest, run with `npm test` from the repo root).
