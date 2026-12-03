export type ProductCategory = 'Potions' | 'Relics' | 'Pantry'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  price: number // mortal dollars
  stock: number // 0 = sold out
  description: string
}

export const CATEGORIES: ProductCategory[] = ['Potions', 'Relics', 'Pantry']

export const FREE_SHIPPING_THRESHOLD = 50

export const PRODUCTS: Product[] = [
  { id: 'p-fog', name: 'Bottled Fog', category: 'Potions', price: 12, stock: 9, description: 'One jar of genuine graveyard fog. Do not open indoors.' },
  { id: 'p-candle', name: 'Cursed Candle', category: 'Relics', price: 18, stock: 6, description: 'Burns with a green flame. Never burns down. Never goes out.' },
  { id: 'p-sauce', name: 'Ghost Pepper Sauce', category: 'Pantry', price: 9, stock: 14, description: 'So hot it haunts you twice. Use one drop at a time.' },
  { id: 'p-mirror', name: 'Haunted Mirror', category: 'Relics', price: 45, stock: 3, description: 'Shows your reflection from three seconds ago. Mostly.' },
  { id: 'p-broom', name: "Witch's Broom (slightly used)", category: 'Relics', price: 32, stock: 5, description: 'One careful owner. Flies a little to the left.' },
  { id: 'p-jam', name: 'Ectoplasm Jam', category: 'Pantry', price: 7, stock: 0, description: 'Glows faintly. Tastes like forgotten birthdays.' },
  { id: 'p-coffee', name: 'Coffin Coffee (dark roast)', category: 'Pantry', price: 14, stock: 11, description: 'Roasted in the dark. Wakes the dead — and you.' },
  { id: 'p-board', name: 'Séance Board', category: 'Relics', price: 27, stock: 4, description: 'Planchette included. Answers sold separately.' },
]
