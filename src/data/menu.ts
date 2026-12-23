export type MenuItem = { name: string; hot?: number; cold?: number; price?: number }
export type MenuGroup = 'Drinks' | 'Food & Snack'
export type MenuCategory = { id: string; group: MenuGroup; title: string; note: string; image: string; dual: boolean; items: MenuItem[] }

export const menuGroups: MenuGroup[] = ['Drinks', 'Food & Snack']

// Prices are in thousand rupiah (K)
export const menu: MenuCategory[] = [
  {
    id: 'coffee',
    group: 'Drinks',
    image: '/assets/menu/cat-coffee.webp',
    title: 'Coffee',
    note: 'Bold espresso, served hot or iced.',
    dual: true,
    items: [
      { name: 'Americano', hot: 9, cold: 10 },
      { name: 'Gula Aren', cold: 14 },
      { name: 'Vanilla', cold: 16 },
      { name: 'Hazelnut', cold: 16 },
      { name: 'Biscoff', cold: 17 },
      { name: 'Butterscotch', cold: 17 },
      { name: 'Salted Caramel', cold: 17 },
      { name: 'Golden Hours', cold: 17 },
      { name: 'Triple Harmony', cold: 17 },
    ],
  },
  {
    id: 'non-coffee',
    group: 'Drinks',
    image: '/assets/menu/cat-non-coffee.webp',
    title: 'Non-Coffee',
    note: 'Creamy, sweet, and caffeine-free.',
    dual: true,
    items: [
      { name: 'Candy Latte', cold: 16 },
      { name: 'Banana Latte', cold: 16 },
      { name: 'Cheese Cake', cold: 16 },
      { name: 'Cookies N Cream', cold: 16 },
      { name: 'Matcha Latte', cold: 17 },
      { name: 'Red Velvet', cold: 17 },
      { name: 'Ube', cold: 17 },
      { name: 'Choco Latte', cold: 17 },
    ],
  },
  {
    id: 'refresher',
    group: 'Drinks',
    image: '/assets/menu/cat-refresher.webp',
    title: 'Refresher',
    note: 'Light, fruity teas for a warm afternoon.',
    dual: true,
    items: [
      { name: 'Lime Tea', hot: 11, cold: 12 },
      { name: 'Peach Tea', hot: 12, cold: 13 },
      { name: 'Lemon Tea', hot: 12, cold: 13 },
      { name: 'Lychee Tea', hot: 13, cold: 14 },
    ],
  },
  {
    id: 'snack',
    group: 'Food & Snack',
    image: '/assets/menu/cat-snack.webp',
    title: 'Snack',
    note: 'Something small to go with your cup.',
    dual: false,
    items: [
      { name: 'Indomie Goreng / Rebus', price: 8 },
      { name: 'Indomie Goreng / Rebus + Telor', price: 11 },
      { name: 'Kentang Goreng', price: 10 },
      { name: 'Otak-Otak', price: 10 },
      { name: 'Mix Platter', price: 15 },
    ],
  },
  {
    id: 'food',
    group: 'Food & Snack',
    image: '/assets/menu/cat-food.webp',
    title: 'Food',
    note: 'Hearty rice plates, made to order.',
    dual: false,
    items: [
      { name: 'Nasi Telor Dadar', price: 10 },
      { name: 'Nasi Telor Pontianak', price: 12 },
      { name: 'Nasi Ayam Baput', price: 12 },
      { name: 'Nasi Kornet', price: 15 },
      { name: 'Nasi Omelet', price: 15 },
      { name: 'Nasi Ayam Goreng Thailand', price: 15 },
      { name: 'Nasi Kulit', price: 20 },
    ],
  },
  {
    id: 'add-on',
    group: 'Food & Snack',
    image: '/assets/menu/cat-add-on.webp',
    title: 'Add On',
    note: 'Make your order a little better.',
    dual: false,
    items: [
      { name: 'Air Mineral', price: 2 },
      { name: 'Madu', price: 3 },
      { name: 'Espresso', price: 3 },
    ],
  },
]

export const priceK = (n?: number) => (n === undefined ? '–' : `${n}K`)

/** Photo of a menu item. `thumb` is the small square used in the list. */
export const itemImage = (name: string, thumb = false) =>
  `/assets/menu/items/${thumb ? 'thumb/' : ''}${name
    .replace(' + Telor', '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')}.webp`
