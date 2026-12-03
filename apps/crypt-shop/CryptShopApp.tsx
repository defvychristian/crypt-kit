import { useEffect, useState } from 'react'
import {
  EmptyCrypt,
  FogModal,
  Ghost,
  GhostButton,
  HauntedBadge,
  HauntedCard,
  CursedInput,
  SpiritMeter,
  TombstoneTable,
} from '../../kit'
import { CATEGORIES, FREE_SHIPPING_THRESHOLD, PRODUCTS, type Product, type ProductCategory } from './data/products'
import {
  addToCart,
  cartCount,
  cartTotal,
  formatPrice,
  removeFromCart,
  setQty,
  shippingProgress,
  type Cart,
} from './lib/shop'

const STORAGE_KEY = 'crypt-kit-cart'

function loadCart(): Cart {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Cart
    if (!Array.isArray(parsed)) return []
    // Drop lines for products that no longer exist.
    return parsed.filter((l) => PRODUCTS.some((p) => p.id === l.productId) && l.qty > 0)
  } catch {
    return []
  }
}

function stockBadge(p: Product) {
  if (p.stock === 0) return <HauntedBadge tone="soldout">Sold out</HauntedBadge>
  if (p.stock <= 3) return <HauntedBadge tone="low">Only {p.stock} left</HauntedBadge>
  return <HauntedBadge tone="stock">In stock</HauntedBadge>
}

/** App 2 — Crypt Shop: a haunted store built entirely on Crypt Kit. */
export default function CryptShopApp() {
  const [cart, setCart] = useState<Cart>(loadCart)
  const [category, setCategory] = useState<'All' | ProductCategory>('All')
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [summoned, setSummoned] = useState(false)
  const [buyer, setBuyer] = useState('')
  const [address, setAddress] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // Storage full or unavailable — the shop still works in memory.
    }
  }, [cart])

  const total = cartTotal(cart, PRODUCTS)
  const ship = shippingProgress(total)
  const visible = category === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)

  const openCheckout = () => {
    setSummoned(false)
    setCheckoutOpen(true)
  }

  const confirmOrder = () => {
    setCart([])
    setSummoned(true)
  }

  return (
    <div className="app-page">
      <header className="app-hero">
        <Ghost tone="amber" size={64} label="Crypt Shop ghost" float />
        <div>
          <h1>Crypt Shop</h1>
          <p className="app-hero__sub">
            Potions, relics and pantry goods from the other side. Free shipping on
            orders over {formatPrice(FREE_SHIPPING_THRESHOLD)} — the courier is a ghost,
            so delivery is fast.
          </p>
        </div>
      </header>

      <div className="app-filters" role="group" aria-label="Filter products by category">
        {(['All', ...CATEGORIES] as const).map((c) => (
          <GhostButton
            key={c}
            small
            variant={category === c ? 'primary' : 'ghost'}
            onClick={() => setCategory(c)}
          >
            {c}
          </GhostButton>
        ))}
      </div>

      <div className="shop-grid">
        {visible.map((p) => (
          <HauntedCard
            key={p.id}
            title={p.name}
            sub={`${p.category} · ${formatPrice(p.price)}`}
            footer={
              <GhostButton
                small
                variant="primary"
                disabled={p.stock === 0}
                onClick={() => setCart(addToCart(cart, p))}
              >
                {p.stock === 0 ? 'Sold out' : 'Add to coffin'}
              </GhostButton>
            }
          >
            <p className="shop-description">{p.description}</p>
            {stockBadge(p)}
          </HauntedCard>
        ))}
      </div>

      <HauntedCard title="Your Coffin" sub={`${cartCount(cart)} item${cartCount(cart) === 1 ? '' : 's'} · subtotal ${formatPrice(total)}`}>
        {cart.length === 0 ? (
          <EmptyCrypt
            title="Your coffin is empty"
            message="Add a potion or a relic above and it will wait for you here."
          />
        ) : (
          <>
            <TombstoneTable
              headers={['Item', 'Qty', 'Price', 'Total', '']}
              rows={cart.map((line) => {
                const p = PRODUCTS.find((x) => x.id === line.productId)!
                return [
                  p.name,
                  <span className="qty-ctl" key="q">
                    <GhostButton small variant="ghost" onClick={() => setCart(setQty(cart, p, line.qty - 1))} aria-label={`Decrease ${p.name}`}>
                      −
                    </GhostButton>
                    <span className="qty-num">{line.qty}</span>
                    <GhostButton small variant="ghost" onClick={() => setCart(setQty(cart, p, line.qty + 1))} aria-label={`Increase ${p.name}`}>
                      +
                    </GhostButton>
                  </span>,
                  formatPrice(p.price),
                  formatPrice(p.price * line.qty),
                  <GhostButton key="rm" small variant="danger" onClick={() => setCart(removeFromCart(cart, p.id))} aria-label={`Remove ${p.name} from coffin`}>
                    Remove
                  </GhostButton>,
                ]
              })}
              total={['', '', '', 'Subtotal', formatPrice(total)]}
            />
            <div className="shop-ship">
              <SpiritMeter
                value={ship.pct}
                label="Free shipping"
                text={ship.free ? 'Free shipping unlocked' : `${formatPrice(ship.remaining)} away from free shipping`}
              />
            </div>
            <div className="ck-card__footer">
              <GhostButton variant="primary" onClick={openCheckout}>
                Summon order · {formatPrice(total)}
              </GhostButton>
              <GhostButton variant="danger" onClick={() => setCart([])}>
                Empty coffin
              </GhostButton>
            </div>
          </>
        )}
      </HauntedCard>

      <FogModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        title={summoned ? 'Order summoned' : 'Summon your order'}
        actions={
          summoned ? (
            <GhostButton variant="primary" onClick={() => setCheckoutOpen(false)}>
              Back to the shop
            </GhostButton>
          ) : (
            <>
              <GhostButton variant="ghost" onClick={() => setCheckoutOpen(false)}>
                Not yet
              </GhostButton>
              <GhostButton variant="primary" disabled={!buyer.trim() || !address.trim()} onClick={confirmOrder}>
                Confirm summon · {formatPrice(total)}
              </GhostButton>
            </>
          )
        }
      >
        {summoned ? (
          <p>
            Thank you, {buyer}. Your order has been summoned and is on its way by ghost
            courier. The shop will not ask questions about the delivery address.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (buyer.trim() && address.trim()) confirmOrder()
            }}
          >
            <div className="modal-fields">
              <CursedInput label="Your name" placeholder="e.g. Morticia Addams" value={buyer} onChange={(e) => setBuyer(e.target.value)} />
              <CursedInput label="Delivery address" placeholder="e.g. 13 Coffin Lane" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <p className="modal-note">
              Total {formatPrice(total)} · {ship.free ? 'free shipping' : `shipping included`} · no
              payment is taken — this is a demo checkout.
            </p>
          </form>
        )}
      </FogModal>
    </div>
  )
}
