import { describe, expect, it } from 'vitest'
import { PRODUCTS } from './data/products'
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

const fog = PRODUCTS.find((p) => p.id === 'p-fog')!
const jam = PRODUCTS.find((p) => p.id === 'p-jam')! // stock 0
const mirror = PRODUCTS.find((p) => p.id === 'p-mirror')! // stock 3

describe('addToCart', () => {
  it('adds a new line with qty 1', () => {
    expect(addToCart([], fog)).toEqual([{ productId: 'p-fog', qty: 1 }])
  })
  it('increments an existing line', () => {
    const cart: Cart = [{ productId: 'p-fog', qty: 1 }]
    expect(addToCart(cart, fog)).toEqual([{ productId: 'p-fog', qty: 2 }])
  })
  it('refuses sold-out products', () => {
    expect(addToCart([], jam)).toEqual([])
  })
  it('never exceeds stock', () => {
    let cart: Cart = []
    for (let i = 0; i < 10; i++) cart = addToCart(cart, mirror)
    expect(cart).toEqual([{ productId: 'p-mirror', qty: 3 }])
  })
  it('ignores an undefined product', () => {
    expect(addToCart([], undefined)).toEqual([])
  })
})

describe('removeFromCart / setQty', () => {
  it('removes a line', () => {
    const cart: Cart = [
      { productId: 'p-fog', qty: 2 },
      { productId: 'p-mirror', qty: 1 },
    ]
    expect(removeFromCart(cart, 'p-fog')).toEqual([{ productId: 'p-mirror', qty: 1 }])
  })
  it('setQty 0 removes the line', () => {
    const cart: Cart = [{ productId: 'p-fog', qty: 2 }]
    expect(setQty(cart, fog, 0)).toEqual([])
  })
  it('setQty clamps to stock', () => {
    const cart: Cart = [{ productId: 'p-mirror', qty: 1 }]
    expect(setQty(cart, mirror, 99)).toEqual([{ productId: 'p-mirror', qty: 3 }])
  })
  it('setQty ignores unknown products', () => {
    const cart: Cart = [{ productId: 'p-fog', qty: 1 }]
    expect(setQty(cart, undefined, 5)).toEqual(cart)
  })
})

describe('cartTotal / cartCount', () => {
  it('totals lines by price x qty', () => {
    const cart: Cart = [
      { productId: 'p-fog', qty: 2 }, // 12 x 2
      { productId: 'p-mirror', qty: 1 }, // 45
    ]
    expect(cartTotal(cart, PRODUCTS)).toBe(69)
    expect(cartCount(cart)).toBe(3)
  })
  it('is 0 for an empty cart', () => {
    expect(cartTotal([], PRODUCTS)).toBe(0)
    expect(cartCount([])).toBe(0)
  })
})

describe('shippingProgress', () => {
  it('reports remaining amount below the threshold', () => {
    expect(shippingProgress(20)).toEqual({ pct: 40, remaining: 30, free: false })
  })
  it('reports free shipping at the threshold', () => {
    expect(shippingProgress(50)).toEqual({ pct: 100, remaining: 0, free: true })
    expect(shippingProgress(120).free).toBe(true)
  })
})

describe('formatPrice', () => {
  it('formats dollars with two decimals', () => {
    expect(formatPrice(12)).toBe('$12.00')
    expect(formatPrice(69.5)).toBe('$69.50')
  })
})

describe('seed products', () => {
  it('ships 8 products, 1 sold out', () => {
    expect(PRODUCTS).toHaveLength(8)
    expect(PRODUCTS.filter((p) => p.stock === 0)).toHaveLength(1)
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(8)
  })
})
