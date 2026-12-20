import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Phone, Search, ShoppingBag, Store, Trash2, User, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  CATEGORY_TILES,
  type CategoryId,
  PRODUCTS,
  type Product,
} from '../data/jewellery'
import { cn } from '../lib/utils'

/* ─── Unified Left Sidebar Drawer (Logo, Catalog, Bag, Wishlist, Store, Account) ─── */
interface CatalogMenuDrawerProps {
  open: boolean
  bagCount: number
  wishlistCount: number
  onClose: () => void
  onSelectCategory: (category: CategoryId) => void
  onOpenBag: () => void
  onOpenWishlist: () => void
  onNavigateSalon: () => void
}

export function CatalogMenuDrawer({
  open,
  bagCount,
  wishlistCount,
  onClose,
  onSelectCategory,
  onOpenBag,
  onOpenWishlist,
  onNavigateSalon,
}: CatalogMenuDrawerProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex bg-black/25 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Jewel Mandhir navigation and concierge menu"
        >
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto bg-white px-7 py-6 shadow-2xl"
          >
            <div>
              {/* Split Height-Matched Official Logo Header */}
              <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-5">
                <a
                  href="#top"
                  onClick={onClose}
                  className="flex items-center gap-2"
                  aria-label="Jewel Mandhir Home"
                >
                  <img
                    src="/images/logo-emblem.png"
                    alt=""
                    aria-hidden="true"
                    className="h-9 w-auto object-contain"
                  />
                  <img
                    src="/images/logo-wordmark.png"
                    alt="Jewel Mandhir — Temple of Radiant Elegance"
                    className="h-9 w-auto object-contain"
                  />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close sidebar menu"
                  className="ml-3 shrink-0 text-[#0A0A0A] hover:opacity-65"
                >
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>

              {/* Bag, Wishlist, Store & Account Quick Actions */}
              <div className="mt-6">
                <p className="text-[10px] font-medium tracking-[0.22em] text-[#8A8A8A] uppercase">
                  Concierge &amp; Bag
                </p>
                <div className="mt-2 divide-y divide-[#F2F2F2]">
                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onOpenBag()
                    }}
                    className="flex w-full items-center justify-between py-3 text-left text-sm text-[#0A0A0A] transition-opacity hover:opacity-65"
                  >
                    <span className="flex items-center gap-3">
                      <ShoppingBag className="h-[18px] w-[18px] stroke-[1.5]" />
                      <span>Shopping Bag</span>
                    </span>
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0A0A0A] px-1.5 text-[10px] font-semibold text-white">
                      {bagCount}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onOpenWishlist()
                    }}
                    className="flex w-full items-center justify-between py-3 text-left text-sm text-[#0A0A0A] transition-opacity hover:opacity-65"
                  >
                    <span className="flex items-center gap-3">
                      <Heart className="h-[18px] w-[18px] stroke-[1.5]" />
                      <span>Wishlist</span>
                    </span>
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C98A5B] px-1.5 text-[10px] font-semibold text-white">
                      {wishlistCount}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onNavigateSalon()
                    }}
                    className="flex w-full items-center justify-between py-3 text-left text-sm text-[#0A0A0A] transition-opacity hover:opacity-65"
                  >
                    <span className="flex items-center gap-3">
                      <Store className="h-[18px] w-[18px] stroke-[1.5]" />
                      <span>Store &amp; Flagship Salon</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onNavigateSalon()
                    }}
                    className="flex w-full items-center justify-between py-3 text-left text-sm text-[#0A0A0A] transition-opacity hover:opacity-65"
                  >
                    <span className="flex items-center gap-3">
                      <User className="h-[18px] w-[18px] stroke-[1.5]" />
                      <span>Account &amp; Appointments</span>
                    </span>
                  </button>
                </div>
              </div>

              {/* Catalog Categories */}
              <div className="mt-7 border-t border-[#EFEFEF] pt-6">
                <p className="text-[10px] font-medium tracking-[0.22em] text-[#8A8A8A] uppercase">
                  Catalog
                </p>
                <ul className="mt-3.5 space-y-3">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCategory('all')
                        onClose()
                      }}
                      className="text-base font-light text-[#0A0A0A] transition-opacity hover:opacity-60"
                    >
                      All Jewellery
                    </button>
                  </li>
                  {CATEGORY_TILES.map((cat) => (
                    <li key={cat.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCategory(cat.id)
                          onClose()
                        }}
                        className="flex w-full items-baseline justify-between text-left text-base font-light text-[#0A0A0A] transition-opacity hover:opacity-60"
                      >
                        <span>{cat.label}</span>
                        <span className="text-[11px] text-[#8E8E8E]">{cat.countLabel}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* House Links */}
              <div className="mt-7 border-t border-[#EFEFEF] pt-5">
                <ul className="space-y-2.5 text-xs font-light text-[#555555]">
                  <li>
                    <a href="#bestsellers" onClick={onClose} className="hover:text-[#0A0A0A]">
                      Bestsellers
                    </a>
                  </li>
                  <li>
                    <a href="#gifting" onClick={onClose} className="hover:text-[#0A0A0A]">
                      Gifting &amp; More
                    </a>
                  </li>
                  <li>
                    <a href="#atelier" onClick={onClose} className="hover:text-[#0A0A0A]">
                      Atelier by Raghav
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 space-y-1.5 border-t border-[#EFEFEF] pt-5 text-xs font-light text-[#555555]">
              <p className="font-normal text-[#0A0A0A]">
                Gold Rate : 24Kt Rate ₹12753/Gm
              </p>
              <a
                href="tel:+9118002124554"
                className="inline-flex items-center gap-2 text-[#0A0A0A] hover:opacity-70"
              >
                <Phone className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>1800 212 4554</span>
              </a>
              <p className="text-[11px] text-[#767676]">
                42 Heritage Arcade, Jubilee Hills, Hyderabad
              </p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─── Minimal Top Search Overlay ─────────────────────────────────────── */
interface SearchOverlayProps {
  open: boolean
  onClose: () => void
  onSelectProduct: (product: Product) => void
}

export function SearchOverlay({ open, onClose, onSelectProduct }: SearchOverlayProps) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const matches = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()),
      )
    : PRODUCTS.slice(0, 4)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Search Jewel Mandhir"
        >
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="border-b border-[#EAEAEA] bg-white px-5 py-8 shadow-xl sm:px-10"
          >
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center gap-3 border-b border-[#DCDCDC] pb-3">
                <Search className="h-4.5 w-4.5 stroke-[1.4] text-[#7A7A7A]" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search rings, solitaires, gold hoops, necklaces..."
                  className="w-full bg-transparent text-sm font-light text-[#1F1F1F] placeholder-[#9B9B9B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="text-[#555555] hover:text-[#111111]"
                >
                  <X className="h-4.5 w-4.5 stroke-[1.4]" />
                </button>
              </div>

              <div className="mt-6">
                <p className="text-[10px] font-medium tracking-[0.2em] text-[#8E8E8E] uppercase">
                  {query.trim() ? `Results (${matches.length})` : 'Popular pieces'}
                </p>

                {matches.length === 0 ? (
                  <p className="mt-4 text-sm font-light text-[#767676]">
                    No pieces matched “{query}”. Try “solitaire”, “hoops”, or “bracelet”.
                  </p>
                ) : (
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {matches.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onClose()
                          onSelectProduct(item)
                        }}
                        className="group text-left"
                      >
                        <div className="aspect-square overflow-hidden bg-[#F7F7F7]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2 text-xs font-normal text-[#1F1F1F]">{item.name}</p>
                        <p className="text-[11px] font-light text-[#767676]">
                          {item.priceFormatted}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─── Architectural Quick View Product Modal ─────────────────────────── */
interface ProductModalProps {
  product: Product | null
  isSaved: boolean
  onClose: () => void
  onToggleWishlist: (id: string) => void
  onAddToBag: (product: Product, size?: string) => void
  onBookPiece: (pieceName: string) => void
}

export function ProductModal({
  product,
  isSaved,
  onClose,
  onToggleWishlist,
  onAddToBag,
  onBookPiece,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState('14')

  useEffect(() => {
    if (!product) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-white shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center bg-white/90 text-[#1F1F1F] hover:bg-[#F2F2F2]"
            >
              <X className="h-4.5 w-4.5 stroke-[1.4]" />
            </button>

            <div className="aspect-square bg-[#F7F7F7] md:aspect-auto">
              <img
                src={product.image}
                alt={product.name}
                className={cn(
                  'h-full w-full object-cover',
                  product.surface === 'white' && 'mix-blend-multiply',
                )}
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10">
              <div>
                <p className="text-[10px] font-medium tracking-[0.22em] text-[#8A8A8A] uppercase">
                  Jewel Mandhir · {product.metal}
                </p>
                <h2
                  id="product-modal-title"
                  className="mt-2 text-2xl font-normal tracking-[-0.015em] text-[#1F1F1F]"
                >
                  {product.name}
                </h2>
                <p className="mt-2 text-lg font-light text-[#1F1F1F]">
                  {product.priceFormatted}
                </p>

                <p className="mt-5 text-xs leading-relaxed font-light text-[#666666]">
                  {product.description}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#EFEFEF] py-4 text-xs">
                  <div>
                    <dt className="text-[#8E8E8E]">Stone</dt>
                    <dd className="mt-0.5 text-[#1F1F1F]">{product.stone}</dd>
                  </div>
                  <div>
                    <dt className="text-[#8E8E8E]">Weight</dt>
                    <dd className="mt-0.5 text-[#1F1F1F]">{product.weight}</dd>
                  </div>
                </dl>

                {product.sizes && (
                  <div className="mt-5">
                    <span className="block text-[11px] text-[#7A7A7A]">
                      Ring size (Indian)
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={cn(
                            'h-9 w-9 border text-xs transition-colors',
                            selectedSize === size
                              ? 'border-[#1F1F1F] bg-[#1F1F1F] text-white'
                              : 'border-[#E0E0E0] text-[#4A4A4A] hover:border-[#1F1F1F]',
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToBag(product, product.sizes ? selectedSize : undefined)
                      onClose()
                    }}
                    className="flex-1 bg-[#1F1F1F] px-6 py-3.5 text-xs font-normal tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#3A3A3A]"
                  >
                    Add to bag
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                    className="flex h-[46px] w-[46px] items-center justify-center border border-[#DCDCDC] text-[#1F1F1F] transition-colors hover:border-[#1F1F1F]"
                  >
                    <Heart
                      className={cn(
                        'h-4 w-4 stroke-[1.4]',
                        isSaved && 'fill-[#1F1F1F] text-[#1F1F1F]',
                      )}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const name = product.name
                    onClose()
                    onBookPiece(name)
                  }}
                  className="w-full py-2 text-center text-xs font-light text-[#5A5A5A] underline decoration-[#B5B5B5] underline-offset-4 hover:text-[#1F1F1F]"
                >
                  Book a private viewing with Raghav
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─── Right Slide-Over Drawer (Wishlist or Shopping Bag) ─────────────── */
export interface BagItem {
  product: Product
  size?: string
  quantity: number
}

interface SideTrayDrawerProps {
  mode: 'wishlist' | 'bag' | null
  wishlistIds: string[]
  bagItems: BagItem[]
  onClose: () => void
  onRemoveWishlist: (id: string) => void
  onRemoveBagItem: (id: string, size?: string) => void
  onSelectProduct: (product: Product) => void
  onCheckoutInquiry: (summary: string) => void
}

export function SideTrayDrawer({
  mode,
  wishlistIds,
  bagItems,
  onClose,
  onRemoveWishlist,
  onRemoveBagItem,
  onSelectProduct,
  onCheckoutInquiry,
}: SideTrayDrawerProps) {
  useEffect(() => {
    if (!mode) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mode, onClose])

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id))
  const bagTotal = bagItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={mode === 'wishlist' ? 'Wishlist' : 'Shopping Bag'}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EFEFEF] px-7 py-6">
              <div className="flex items-center gap-2.5">
                {mode === 'wishlist' ? (
                  <Heart className="h-4 w-4 stroke-[1.4]" />
                ) : (
                  <ShoppingBag className="h-4 w-4 stroke-[1.4]" />
                )}
                <h2 className="text-sm font-normal tracking-[0.14em] text-[#1F1F1F] uppercase">
                  {mode === 'wishlist'
                    ? `Wishlist (${savedProducts.length})`
                    : `Bag (${bagItems.reduce((n, i) => n + i.quantity, 0)})`}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="text-[#4A4A4A] hover:text-[#111111]"
              >
                <X className="h-5 w-5 stroke-[1.35]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-6">
              {mode === 'wishlist' ? (
                savedProducts.length === 0 ? (
                  <p className="mt-16 text-center text-sm font-light text-[#828282]">
                    Your wishlist is currently empty.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#F0F0F0]">
                    {savedProducts.map((item) => (
                      <li key={item.id} className="flex items-center gap-4 py-4">
                        <button
                          type="button"
                          onClick={() => {
                            onClose()
                            onSelectProduct(item)
                          }}
                          className="h-20 w-20 shrink-0 overflow-hidden bg-[#F7F7F7]"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </button>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-normal text-[#1F1F1F]">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-xs font-light text-[#767676]">
                            {item.priceFormatted}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveWishlist(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-2 text-[#8A8A8A] hover:text-[#1F1F1F]"
                        >
                          <Trash2 className="h-4 w-4 stroke-[1.4]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )
              ) : bagItems.length === 0 ? (
                <p className="mt-16 text-center text-sm font-light text-[#828282]">
                  Your bag is currently empty.
                </p>
              ) : (
                <ul className="divide-y divide-[#F0F0F0]">
                  {bagItems.map((entry) => (
                    <li
                      key={`${entry.product.id}-${entry.size ?? 'std'}`}
                      className="flex items-center gap-4 py-4"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#F7F7F7]">
                        <img
                          src={entry.product.image}
                          alt={entry.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-normal text-[#1F1F1F]">
                          {entry.product.name}
                        </p>
                        <p className="mt-0.5 text-[11px] font-light text-[#828282]">
                          {entry.size ? `Size ${entry.size} · ` : ''}Qty {entry.quantity}
                        </p>
                        <p className="mt-1 text-xs font-normal text-[#1F1F1F]">
                          {entry.product.priceFormatted}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveBagItem(entry.product.id, entry.size)}
                        aria-label={`Remove ${entry.product.name}`}
                        className="p-2 text-[#8A8A8A] hover:text-[#1F1F1F]"
                      >
                        <Trash2 className="h-4 w-4 stroke-[1.4]" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {mode === 'bag' && bagItems.length > 0 && (
              <div className="border-t border-[#EFEFEF] px-7 py-6">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-light text-[#6E6E6E]">Estimated total</span>
                  <span className="font-medium text-[#1F1F1F]">
                    ₹{bagTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const summary = bagItems
                      .map((i) => `${i.product.name}${i.size ? ` (Size ${i.size})` : ''} × ${i.quantity}`)
                      .join(', ')
                    onClose()
                    onCheckoutInquiry(`I would like to reserve these pieces: ${summary}.`)
                  }}
                  className="mt-5 w-full bg-[#1F1F1F] px-6 py-3.5 text-xs font-normal tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#3A3A3A]"
                >
                  Reserve with Raghav’s Concierge
                </button>
              </div>
            )}

            {mode === 'wishlist' && savedProducts.length > 0 && (
              <div className="border-t border-[#EFEFEF] px-7 py-6">
                <button
                  type="button"
                  onClick={() => {
                    const summary = savedProducts.map((p) => p.name).join(', ')
                    onClose()
                    onCheckoutInquiry(`I would like a private viewing for: ${summary}.`)
                  }}
                  className="w-full bg-[#1F1F1F] px-6 py-3.5 text-xs font-normal tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#3A3A3A]"
                >
                  Book viewing for saved pieces
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
