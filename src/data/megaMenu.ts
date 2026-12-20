import type { CategoryId } from './jewellery'

export interface MegaMenuLink {
  label: string
  action: 'category' | 'anchor'
  target: CategoryId | string
}

export interface MegaMenuColumn {
  heading: string
  links: MegaMenuLink[]
  secondaryHeading?: string
  secondaryLinks?: MegaMenuLink[]
}

export interface MegaMenuConfig {
  id: string
  label: string
  action: 'category' | 'anchor'
  target: CategoryId | string
  withIcon?: boolean
  columns: [MegaMenuColumn, MegaMenuColumn, MegaMenuColumn]
  feature: {
    image: string
    caption: string
    target: CategoryId | string
    action: 'category' | 'anchor'
  }
}

export const MEGA_MENU_ITEMS: MegaMenuConfig[] = [
  {
    id: 'gold',
    label: 'Gold Jewellery',
    action: 'category',
    target: 'earrings',
    columns: [
      {
        heading: 'By Category',
        links: [
          { label: 'Bridal Chokers & Harams', action: 'category', target: 'necklaces' },
          { label: 'Temple Nakshi Jhumkas', action: 'category', target: 'earrings' },
          { label: '22K Gold Bangles & Kadas', action: 'category', target: 'bracelets' },
          { label: 'Sculpted Gold Bands', action: 'category', target: 'rings' },
        ],
        secondaryHeading: 'Purity',
        secondaryLinks: [
          { label: '22K BIS 916 HUID Gold', action: 'category', target: 'all' },
          { label: '18K Contemporary Gold', action: 'category', target: 'necklaces' },
        ],
      },
      {
        heading: 'Featured',
        links: [
          { label: 'Under ₹75,000', action: 'category', target: 'all' },
          { label: '₹75,000 – ₹2,00,000', action: 'category', target: 'earrings' },
          { label: 'Royal Bridal Suites', action: 'category', target: 'necklaces' },
          { label: 'Bespoke by Raghav', action: 'anchor', target: '#appointment' },
          { label: 'Bestsellers', action: 'anchor', target: '#bestsellers' },
        ],
      },
      {
        heading: 'Occasion',
        links: [
          { label: 'Wedding & Muhurtham', action: 'category', target: 'necklaces' },
          { label: 'Festive Heirlooms', action: 'category', target: 'earrings' },
          { label: 'Anniversary', action: 'category', target: 'bracelets' },
          { label: 'Everyday Rituals', action: 'category', target: 'rings' },
          { label: 'Family Gifting', action: 'category', target: 'all' },
        ],
      },
    ],
    feature: {
      image: '/images/collection-jhumka.jpg',
      caption: 'Heirloom 22K Gold Treasures',
      action: 'category',
      target: 'earrings',
    },
  },
  {
    id: 'diamond',
    label: 'Diamond Jewellery',
    action: 'category',
    target: 'engagement',
    columns: [
      {
        heading: 'Diamond Styles',
        links: [
          { label: 'Solitaire Engagement Rings', action: 'category', target: 'engagement' },
          { label: 'Pear & Halo Pendants', action: 'category', target: 'necklaces' },
          { label: 'Drop & Stud Earrings', action: 'category', target: 'earrings' },
          { label: 'Full Eternity Bands', action: 'category', target: 'rings' },
        ],
        secondaryHeading: 'Certification',
        secondaryLinks: [
          { label: 'IGI Certified Solitaires', action: 'category', target: 'engagement' },
          { label: 'GIA Graded Natural Stones', action: 'anchor', target: '#appointment' },
        ],
      },
      {
        heading: 'Featured',
        links: [
          { label: 'Oval Cut Solitaires', action: 'category', target: 'engagement' },
          { label: 'Pear Cut Drops', action: 'category', target: 'earrings' },
          { label: 'Station Bracelets', action: 'category', target: 'bracelets' },
          { label: 'Loupe Review with Raghav', action: 'anchor', target: '#appointment' },
        ],
      },
      {
        heading: 'Occasion',
        links: [
          { label: 'Engagement & Proposal', action: 'category', target: 'engagement' },
          { label: 'Milestone Anniversary', action: 'category', target: 'rings' },
          { label: 'Evening Cocktail', action: 'category', target: 'earrings' },
          { label: 'Birthday', action: 'category', target: 'necklaces' },
        ],
      },
    ],
    feature: {
      image: '/images/collection-solitaire.jpg',
      caption: 'Certified Natural Solitaires',
      action: 'category',
      target: 'engagement',
    },
  },
  {
    id: 'platinum',
    label: 'Platinum Jewellery',
    action: 'category',
    target: 'rings',
    columns: [
      {
        heading: 'Platinum 950',
        links: [
          { label: 'Eternity Diamond Bands', action: 'category', target: 'rings' },
          { label: 'Floating Solitaire Necklaces', action: 'category', target: 'necklaces' },
          { label: 'Couple Wedding Bands', action: 'category', target: 'engagement' },
          { label: 'Minimalist Chains', action: 'category', target: 'bracelets' },
        ],
      },
      {
        heading: 'Featured',
        links: [
          { label: 'Éternité Full Band', action: 'category', target: 'rings' },
          { label: 'Aria Floating Solitaire', action: 'category', target: 'necklaces' },
          { label: 'Stackable Bands', action: 'category', target: 'rings' },
          { label: 'Custom Engraving', action: 'anchor', target: '#appointment' },
        ],
      },
      {
        heading: 'Occasion',
        links: [
          { label: 'Vows & Engagement', action: 'category', target: 'engagement' },
          { label: 'Modern Daily Wear', action: 'category', target: 'rings' },
          { label: 'Anniversary Upgrade', action: 'anchor', target: '#appointment' },
        ],
      },
    ],
    feature: {
      image: '/images/min-cat-eternity.jpg',
      caption: 'Platinum 950 Permanence',
      action: 'category',
      target: 'rings',
    },
  },
  {
    id: 'silver',
    label: 'Silver Jewellery',
    action: 'category',
    target: 'bracelets',
    columns: [
      {
        heading: 'Fine Silver & White Gold',
        links: [
          { label: 'Delicate Station Bracelets', action: 'category', target: 'bracelets' },
          { label: 'Minimalist Chains', action: 'category', target: 'necklaces' },
          { label: 'Everyday Studs', action: 'category', target: 'earrings' },
          { label: 'Stacking Rings', action: 'category', target: 'rings' },
        ],
      },
      {
        heading: 'Featured',
        links: [
          { label: 'Gifts Under ₹50,000', action: 'category', target: 'all' },
          { label: 'Céleste Station Collection', action: 'category', target: 'bracelets' },
          { label: 'Curated Gift Boxes', action: 'anchor', target: '#appointment' },
        ],
      },
      {
        heading: 'Occasion',
        links: [
          { label: 'Birthday', action: 'category', target: 'bracelets' },
          { label: 'Graduation', action: 'category', target: 'necklaces' },
          { label: 'Housewarming', action: 'anchor', target: '#appointment' },
          { label: 'Festive Gifting', action: 'category', target: 'all' },
        ],
      },
    ],
    feature: {
      image: '/images/min-cat-bracelet.jpg',
      caption: 'Céleste Delicate Chains',
      action: 'category',
      target: 'bracelets',
    },
  },
  {
    id: 'daily',
    label: 'Daily Wear',
    action: 'category',
    target: 'necklaces',
    columns: [
      {
        heading: 'Effortless Silhouettes',
        links: [
          { label: 'Pear Halo Pendants', action: 'category', target: 'necklaces' },
          { label: 'Minimalist Gold Bands', action: 'category', target: 'rings' },
          { label: 'Diamond Station Bracelets', action: 'category', target: 'bracelets' },
          { label: 'Lightweight Drop Earrings', action: 'category', target: 'earrings' },
        ],
      },
      {
        heading: 'Featured',
        links: [
          { label: 'Workwear Essentials', action: 'category', target: 'necklaces' },
          { label: 'Layering Sets', action: 'category', target: 'bracelets' },
          { label: 'Bestsellers', action: 'anchor', target: '#bestsellers' },
        ],
      },
      {
        heading: 'Style',
        links: [
          { label: 'Quiet Minimalism', action: 'category', target: 'rings' },
          { label: '18K Rose-Champagne', action: 'category', target: 'necklaces' },
          { label: 'Everyday Diamonds', action: 'category', target: 'earrings' },
        ],
      },
    ],
    feature: {
      image: '/images/collection-pendant.jpg',
      caption: 'Everyday Radiant Rituals',
      action: 'category',
      target: 'necklaces',
    },
  },
  {
    id: 'coins',
    label: 'Coins & Gifts',
    action: 'category',
    target: 'all',
    columns: [
      {
        heading: 'Gifting',
        links: [
          { label: '24K 999 Pure Gold Coins', action: 'anchor', target: '#appointment' },
          { label: 'Fine Jewellery Gifts', action: 'category', target: 'all' },
          { label: 'Bridal Blessing Sets', action: 'category', target: 'necklaces' },
          { label: 'Personalised Engraving', action: 'anchor', target: '#appointment' },
        ],
        secondaryHeading: 'Recipient',
        secondaryLinks: [
          { label: 'Gifts for Her', action: 'category', target: 'necklaces' },
          { label: 'Gifts for Family', action: 'category', target: 'all' },
        ],
      },
      {
        heading: 'Featured',
        links: [
          { label: 'Under ₹60,000', action: 'category', target: 'bracelets' },
          { label: '₹60,000 – ₹1,50,000', action: 'category', target: 'earrings' },
          { label: 'Heirloom Presentation Boxes', action: 'anchor', target: '#appointment' },
        ],
      },
      {
        heading: 'Occasion',
        links: [
          { label: 'Wedding', action: 'category', target: 'engagement' },
          { label: 'Anniversary', action: 'category', target: 'rings' },
          { label: 'Akshaya Tritiya & Diwali', action: 'anchor', target: '#appointment' },
          { label: 'Naming Ceremony', action: 'category', target: 'all' },
        ],
      },
    ],
    feature: {
      image: '/images/min-editorial.jpg',
      caption: 'Timeless Gifting Editions',
      action: 'category',
      target: 'all',
    },
  },
  {
    id: 'digigold',
    label: 'Digi Gold',
    action: 'anchor',
    target: '#bestsellers',
    columns: [
      {
        heading: 'Digital Gold',
        links: [
          { label: '24K 999 Vault Accumulation', action: 'anchor', target: '#appointment' },
          { label: 'Live Gold Rate Lock', action: 'anchor', target: '#appointment' },
          { label: 'Redeem Into Jewellery', action: 'category', target: 'all' },
        ],
      },
      {
        heading: 'Benefits',
        links: [
          { label: '100% Insured Vault Storage', action: 'anchor', target: '#atelier' },
          { label: 'Zero Wastage Redemption', action: 'anchor', target: '#appointment' },
          { label: 'Instant Salon Conversion', action: 'anchor', target: '#appointment' },
        ],
      },
      {
        heading: 'Support',
        links: [
          { label: 'Speak with Raghav’s Desk', action: 'anchor', target: '#appointment' },
          { label: 'Store Consultation', action: 'anchor', target: '#appointment' },
        ],
      },
    ],
    feature: {
      image: '/images/collection-haar.jpg',
      caption: 'Redeem Into Bridal Heirlooms',
      action: 'category',
      target: 'necklaces',
    },
  },
  {
    id: 'scheme',
    label: 'Gold Scheme',
    action: 'anchor',
    target: '#appointment',
    columns: [
      {
        heading: 'Monthly Plans',
        links: [
          { label: '11-Month Bridal Advance', action: 'anchor', target: '#appointment' },
          { label: 'Flexible Weight Plan', action: 'anchor', target: '#appointment' },
          { label: 'Old Gold Exchange Upgrade', action: 'anchor', target: '#appointment' },
        ],
      },
      {
        heading: 'Privileges',
        links: [
          { label: 'Zero Making Charge Tiers', action: 'anchor', target: '#appointment' },
          { label: 'Priority Private Salon Slots', action: 'anchor', target: '#appointment' },
          { label: 'Lifetime Buyback Promise', action: 'anchor', target: '#atelier' },
        ],
      },
      {
        heading: 'Enrolment',
        links: [
          { label: 'Book Scheme Consultation', action: 'anchor', target: '#appointment' },
          { label: 'Visit Jubilee Hills Salon', action: 'anchor', target: '#appointment' },
        ],
      },
    ],
    feature: {
      image: '/images/collection-bridal.jpg',
      caption: 'Plan Your Bridal Trousseau',
      action: 'anchor',
      target: '#appointment',
    },
  },
  {
    id: 'about',
    label: 'About Us',
    action: 'anchor',
    target: '#about-us',
    withIcon: true,
    columns: [
      {
        heading: 'The House',
        links: [
          { label: 'Our Heritage Since 1990', action: 'anchor', target: '#about-us' },
          { label: 'Curated by Raghav', action: 'anchor', target: '#atelier' },
          { label: 'Master Karigar Atelier', action: 'anchor', target: '#atelier' },
        ],
      },
      {
        heading: 'Assurance',
        links: [
          { label: 'BIS 916 HUID Purity', action: 'anchor', target: '#atelier' },
          { label: 'IGI & GIA Diamond Grading', action: 'anchor', target: '#atelier' },
          { label: 'Lifetime Cleaning & Exchange', action: 'anchor', target: '#atelier' },
        ],
      },
      {
        heading: 'Visit Us',
        links: [
          { label: 'Book Private Viewing', action: 'anchor', target: '#appointment' },
          { label: 'Flagship Boutique Location', action: 'anchor', target: '#appointment' },
          { label: 'Live HD Video Consultation', action: 'anchor', target: '#appointment' },
        ],
      },
    ],
    feature: {
      image: '/images/atelier-craft.jpg',
      caption: 'Inside the Jewel Mandhir Atelier',
      action: 'anchor',
      target: '#atelier',
    },
  },
]
