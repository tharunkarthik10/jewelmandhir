export type CategoryId =
  | 'all'
  | 'bracelets'
  | 'necklaces'
  | 'earrings'
  | 'rings'
  | 'engagement'

export interface Product {
  id: string
  name: string
  subtitle: string
  category: Exclude<CategoryId, 'all'>
  price: number
  priceFormatted: string
  metal: string
  stone: string
  weight: string
  image: string
  surface: 'white' | 'grey' | 'editorial'
  bestseller?: boolean
  description: string
  sizes?: string[]
}

export interface CategoryTile {
  id: Exclude<CategoryId, 'all'>
  label: string
  image: string
  span: 'single' | 'wide'
  countLabel: string
  editorial?: boolean
}

export const PRODUCTS: Product[] = [
  {
    id: 'eternite-diamond-band',
    name: 'Éternité Pavé Band',
    subtitle: 'Platinum 950 · 1.80 ct Full Eternity',
    category: 'rings',
    price: 185000,
    priceFormatted: '₹1,85,000',
    metal: 'Platinum 950',
    stone: '1.80 ct EF-VVS Rounds',
    weight: '5.1g',
    image: '/images/min-cat-eternity.jpg',
    surface: 'grey',
    bestseller: true,
    description:
      'An unbroken circle of shared-prong round brilliant natural diamonds engineered to sit effortlessly on its own or flush beside a solitaire.',
    sizes: ['10', '12', '14', '16', '18'],
  },
  {
    id: 'seraphina-pear-earrings',
    name: 'Seraphina Pear Drops',
    subtitle: '18K White Gold · 1.20 ct Diamonds',
    category: 'earrings',
    price: 164000,
    priceFormatted: '₹1,64,000',
    metal: '18K White Gold',
    stone: '1.20 ct IGI Pear Diamonds',
    weight: '4.8g Pair',
    image: '/images/min-cat-earrings.jpg',
    surface: 'grey',
    bestseller: true,
    description:
      'Matched pear-cut diamond drops suspended beneath crisp round brilliant studs—hand-selected by Raghav for luminous movement.',
  },
  {
    id: 'celeste-station-bracelet',
    name: 'Céleste Station Bracelet',
    subtitle: '18K White Gold · 0.42 ct Diamonds',
    category: 'bracelets',
    price: 58000,
    priceFormatted: '₹58,000',
    metal: '18K White Gold',
    stone: '0.42 ct Bezel Diamonds',
    weight: '3.4g',
    image: '/images/min-cat-bracelet.jpg',
    surface: 'grey',
    bestseller: true,
    description:
      'Five bezel-set brilliant natural diamonds spaced evenly along a gossamer white-gold chain for quiet, everyday layering.',
  },
  {
    id: 'aria-solitaire-necklace',
    name: 'Aria Floating Solitaire',
    subtitle: 'Platinum 950 · 0.65 ct Round Cut',
    category: 'necklaces',
    price: 128000,
    priceFormatted: '₹1,28,000',
    metal: 'Platinum 950',
    stone: '0.65 ct IGI Certified',
    weight: '4.1g',
    image: '/images/min-cat-necklace.jpg',
    surface: 'grey',
    bestseller: true,
    description:
      'A pure four-prong solitaire suspended on a delicate platinum chain designed to rest cleanly at the collarbone.',
  },
  {
    id: 'celeste-oval-solitaire',
    name: 'Celeste Oval Solitaire',
    subtitle: '18K Champagne Gold · 1.35 ct Solitaire',
    category: 'engagement',
    price: 264000,
    priceFormatted: '₹2,64,000',
    metal: '18K BIS Hallmarked Gold',
    stone: '1.35 ct IGI VVS1 Oval',
    weight: '4.4g',
    image: '/images/collection-solitaire.jpg',
    surface: 'editorial',
    description:
      'An architectural cathedral pavé ring cradling a fiery 1.35 carat oval-cut natural solitaire diamond, personally curated by Raghav.',
    sizes: ['10', '12', '14', '16', '18'],
  },
  {
    id: 'aurum-pear-pendant',
    name: 'Aurum Pear Halo Pendant',
    subtitle: '18K Rose-Champagne Gold · 0.48 ct',
    category: 'necklaces',
    price: 78500,
    priceFormatted: '₹78,500',
    metal: '18K Rose-Champagne Gold',
    stone: '0.48 ct EF-VVS Halo',
    weight: '3.6g',
    image: '/images/collection-pendant.jpg',
    surface: 'editorial',
    description:
      'A luminous pear-cut natural diamond wrapped in a whisper-thin pavé halo on a fine diamond-cut cable chain.',
  },
  {
    id: 'mandhir-duo-bands',
    name: 'Mandhir Sculpted Gold Bands',
    subtitle: '22K BIS 916 Gold · Minimalist Pair',
    category: 'engagement',
    price: 68000,
    priceFormatted: '₹68,000',
    metal: '22K BIS 916 Gold',
    stone: 'Hand-Burnished Finish',
    weight: '8.4g Pair',
    image: '/images/min-editorial.jpg',
    surface: 'editorial',
    description:
      'Whisper-clean rounded 22K gold wedding bands crafted for effortless daily comfort and enduring warmth.',
    sizes: ['10', '12', '14', '16', '18', '20'],
  },
  {
    id: 'devika-nakshi-jhumkas',
    name: 'Devika Nakshi Jhumkas',
    subtitle: '22K Antique Gold · South Sea Pearls',
    category: 'earrings',
    price: 142000,
    priceFormatted: '₹1,42,000',
    metal: '22K BIS 916 Antique Gold',
    stone: 'South Sea Pearl Drops',
    weight: '19.8g Pair',
    image: '/images/collection-jhumka.jpg',
    surface: 'editorial',
    description:
      'Heirloom South Indian nakshi lotus carvings finished in warm matte gold with finely strung natural pearl drops.',
  },
]

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: 'bracelets',
    label: 'Bracelets',
    image: '/images/min-cat-bracelet.jpg',
    span: 'single',
    countLabel: '12 designs',
  },
  {
    id: 'necklaces',
    label: 'Necklaces',
    image: '/images/min-cat-necklace.jpg',
    span: 'single',
    countLabel: '18 designs',
  },
  {
    id: 'earrings',
    label: 'Earrings',
    image: '/images/min-cat-earrings.jpg',
    span: 'single',
    countLabel: '24 designs',
  },
  {
    id: 'rings',
    label: 'Rings',
    image: '/images/min-cat-eternity.jpg',
    span: 'single',
    countLabel: '21 designs',
  },
  {
    id: 'engagement',
    label: 'Engagement Rings',
    image: '/images/collection-solitaire.jpg',
    span: 'wide',
    countLabel: 'Bespoke solitaires',
    editorial: true,
  },
]
