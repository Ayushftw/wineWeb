export const CATEGORIES = [
  'All',
  'Red Wine',
  'White Wine',
  'Rosé',
  'Sparking',
  'Whiskey',
  'Gin',
  'Rum',
]

/** @typedef {{ id: string; name: string; note: string; price: number; category: string; gradient: [string, string]; featured?: boolean }} Wine */

/** @type {Wine[]} */
export const featuredWines = [
  {
    id: 'f1',
    name: 'Château Lumière',
    note: 'Left bank · 2016',
    price: 189,
    category: 'Red Wine',
    gradient: ['#2a0a12', '#7b1d3a'],
  },
  {
    id: 'f2',
    name: 'Cuvée Velours Blanc',
    note: 'Burgundy · 2019',
    price: 96,
    category: 'White Wine',
    gradient: ['#1a1510', '#c9a0a0'],
  },
  {
    id: 'f3',
    name: 'Rosé des Arcades',
    note: 'Provence · 2021',
    price: 64,
    category: 'Rosé',
    gradient: ['#260f18', '#b85c7a'],
  },
]

/** @type {Wine[]} */
export const catalogWines = [
  ...featuredWines,
  {
    id: 'c1',
    name: 'Noir Réserve',
    note: 'Rhône · 2017',
    price: 142,
    category: 'Red Wine',
    gradient: ['#1a0508', '#5c1024'],
  },
  {
    id: 'c2',
    name: 'Brut Orée',
    note: 'Champagne · NV',
    price: 118,
    category: 'Sparking',
    gradient: ['#18140e', '#8a7355'],
  },
  {
    id: 'c3',
    name: 'Verre de Minuit',
    note: 'Loire · 2020',
    price: 54,
    category: 'White Wine',
    gradient: ['#0f1412', '#5e7265'],
  },
  {
    id: 'c4',
    name: 'Barrel Select Rye',
    note: 'Kentucky · 8 yr',
    price: 198,
    category: 'Whiskey',
    gradient: ['#140c08', '#6b4423'],
  },
  {
    id: 'c5',
    name: 'Garden Gin',
    note: 'London Dry',
    price: 72,
    category: 'Gin',
    gradient: ['#0c1210', '#3d5c50'],
  },
  {
    id: 'c6',
    name: 'Amber Harbor Rum',
    note: 'Caribbean · aged',
    price: 89,
    category: 'Rum',
    gradient: ['#120a06', '#8b4513'],
  },
]

/** @type {(Wine & { rank: number; tall?: boolean })[]} */
export const bestsellers = [
  {
    id: 'b1',
    rank: 1,
    name: 'Légende Impériale',
    note: 'Margaux · 2015',
    price: 265,
    category: 'Red Wine',
    gradient: ['#1f0610', '#4a0f22'],
    featured: true,
    tall: true,
  },
  {
    id: 'b2',
    rank: 2,
    name: 'Sillage Blanc',
    note: 'Meursault · 2018',
    price: 156,
    category: 'White Wine',
    gradient: ['#12100c', '#6b5b45'],
  },
  {
    id: 'b3',
    rank: 3,
    name: 'Éclat Nocturne',
    note: 'Bordeaux · 2014',
    price: 312,
    category: 'Red Wine',
    gradient: ['#18060a', '#602035'],
    featured: true,
    tall: true,
  },
  {
    id: 'b4',
    rank: 4,
    name: 'Étoile Brut',
    note: 'Champagne · NV',
    price: 134,
    category: 'Sparking',
    gradient: ['#101010', '#7a6a52'],
  },
  {
    id: 'b5',
    rank: 5,
    name: 'Soleil Rosé',
    note: 'Côtes · 2022',
    price: 48,
    category: 'Rosé',
    gradient: ['#1a0a10', '#a06074'],
  },
]

export const reviews = [
  {
    id: 'r1',
    quote:
      'A cellar experience delivered to my door. The Légende Impériale was transcendent.',
    author: 'Elena V.',
    stars: 5,
    wine: 'Légende Impériale',
  },
  {
    id: 'r2',
    quote: 'Warm recommendations, impeccable packaging — like Paris in a box.',
    author: 'Marcus T.',
    stars: 5,
    wine: 'Sillage Blanc',
  },
  {
    id: 'r3',
    quote: 'The curation feels personal. Every bottle has a story worth telling.',
    author: 'Amélie R.',
    stars: 4,
    wine: "Cuvée Velours",
  },
]
