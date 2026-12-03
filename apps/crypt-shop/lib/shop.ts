/**
 * Crypt Shop — pure cart logic. No DOM, no storage, no I/O.
 * The React app owns persistence (localStorage); this module only transforms
 * carts, so it runs identically in the browser and in tests.
 */
import { FREE_SHIPPING_THRESHOLD, type Product } from '../data/products'

export interface CartLine {
  productId: string
  qty: number
}

export type Cart = CartLine[]

/** Adds one unit. Sold-out products and unknown ids are ignored. */
export function addToCart(cart: Cart, product: Product | undefined): Cart {
  if (!product || product.stock <= 0) return cart
  const line = cart.find((l) => l.productId === product.id)
  if (line) {
    if (line.qty >= product.stock) return cart
    return cart.map((l) => (l.productId === product.id ? { ...l, qty: l.qty + 1 } : l))
  }
  return [...cart, { productId: product.id, qty: 1 }]
}

/** Removes a line entirely. Unknown id = no change. */
export function removeFromCart(cart: Cart, productId: string): Cart {
  return cart.filter((l) => l.productId !== productId)
}

/** Sets a quantity. 0 removes the line; over stock clamps to stock; unknown id = no change. */
export function setQty(cart: Cart, product: Product | undefined, qty: number): Cart {
  if (!product) return cart
  if (qty <= 0) return removeFromCart(cart, product.id)
  const clamped = Math.min(qty, product.stock)
  if (!cart.some((l) => l.productId === product.id)) return cart
  return cart.map((l) => (l.productId === product.id ? { ...l, qty: clamped } : l))
}

export function cartCount(cart: Cart): number {
  return cart.reduce((n, l) => n + l.qty, 0)
}

export function cartTotal(cart: Cart, products: Product[]): number {
  return cart.reduce((sum, l) => {
    const p = products.find((p) => p.id === l.productId)
    return p ? sum + p.price * l.qty : sum
  }, 0)
}

export function shippingProgress(total: number): { pct: number; remaining: number; free: boolean } {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - total)
  return {
    pct: Math.min(100, Math.round((total / FREE_SHIPPING_THRESHOLD) * 100)),
    remaining,
    free: total >= FREE_SHIPPING_THRESHOLD,
  }
}

export function formatPrice(n: number): string {
  return `$${n.toFixed(2)}`
}
