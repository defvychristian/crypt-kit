# Crypt Shop — App 2 built on Crypt Kit

A haunted store. Potions, relics and pantry goods from the other side — with a
cart that actually works.

## What it does

- **Product grid** — 8 products across 3 categories (Potions / Relics / Pantry),
  with prices, one-line descriptions and stock badges (In stock / Only N left / Sold out).
- **Category filter** — All / Potions / Relics / Pantry.
- **Cart ("Your Coffin")** — add, change quantity, remove lines (TombstoneTable),
  subtotal, and a SpiritMeter tracking free shipping at $50.
- **Checkout** — FogModal with name + address, then an "Order summoned"
  confirmation; the cart empties. Demo checkout: no payment is taken.
- **Persists** in `localStorage` (`crypt-kit-cart`). Sold-out products cannot be
  added; quantities never exceed stock.

## Kit components used

`HauntedCard`, `GhostButton`, `CursedInput`, `HauntedBadge`, `SpiritMeter`,
`FogModal`, `TombstoneTable`, `Ghost`, `EmptyCrypt` — everything visual comes
from `kit/`. The only code in this folder is app state, the product list in
`data/products.ts`, and the pure logic in `lib/shop.ts`.

## Logic

`lib/shop.ts` is pure: `addToCart`, `removeFromCart`, `setQty`, `cartCount`,
`cartTotal`, `shippingProgress`, `formatPrice`. No DOM, no storage — covered by
`shop.test.ts` (Vitest, run with `npm test` from the repo root).
