import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { type CategoryId, PRODUCTS, type Product } from '../data/jewellery'
import { cn } from '../lib/utils'

interface CatalogSectionProps {
  activeCategory: CategoryId
  onChangeCategory: (category: CategoryId) => void
  wishlistIds: string[]
  onToggleWishlist: (id: string) => void
  onSelectProduct: (product: Product) => void
}

const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bracelets', label: 'Bracelets' },
  { id: 'necklaces', label: 'Necklaces' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'rings', label: 'Rings' },
  { id: 'engagement', label: 'Engagement Rings' },
]

export function CatalogSection({
  activeCategory,
  onChangeCategory,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
}: CatalogSectionProps) {
  const filtered =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory)

  return (
    <section
      id="catalog"
      className="flex min-h-[82vh] w-full scroll-mt-[116px] flex-col justify-center bg-gradient-to-b from-white via-[#FAFAFA] to-white py-14 sm:py-20"
    >
      <div className="w-full px-2 sm:px-3 lg:px-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 px-1 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-[10px] font-medium tracking-[0.26em] text-[#555555] uppercase">
              Full Collection
            </p>
            <h2 className="mt-1.5 text-2xl font-light tracking-[-0.015em] text-[#0A0A0A] sm:text-3xl">
              Curated by Raghav
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter catalog"
            className="flex flex-wrap gap-x-6 gap-y-2"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeCategory(tab.id)}
                  className={cn(
                    'pb-1 text-xs tracking-[0.02em] transition-colors duration-200',
                    active
                      ? 'border-b-2 border-[#0A0A0A] font-semibold text-[#0A0A0A]'
                      : 'text-[#4A4A4A] hover:text-[#0A0A0A]',
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </motion.div>

        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3 lg:grid-cols-4">
          {filtered.map((product, idx) => {
            const isSaved = wishlistIds.includes(product.id)
            return (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex h-full flex-col overflow-hidden bg-[#F8F8F8] transition-colors duration-300 hover:bg-[#F3F3F3]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F7F8FA]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`View ${product.name}`}
                    className="block h-full w-full"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.06]"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
                    className={cn(
                      'absolute top-2.5 right-2.5 flex h-7.5 w-7.5 items-center justify-center rounded-full bg-white/90 text-[#0A0A0A] shadow-xs transition-opacity duration-300 hover:opacity-75 sm:top-3.5 sm:right-3.5 sm:h-9 sm:w-9',
                      isSaved
                        ? 'opacity-100'
                        : 'opacity-90 lg:opacity-0 lg:group-hover:opacity-100 lg:focus:opacity-100',
                    )}
                  >
                    <Heart
                      className={cn(
                        'h-3.5 w-3.5 stroke-[1.5] sm:h-4 sm:w-4',
                        isSaved && 'fill-[#0A0A0A] text-[#0A0A0A]',
                      )}
                    />
                  </button>
                </div>

                <div className="mt-auto flex flex-col gap-0.5 bg-white px-1 pt-2.5 pb-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 sm:px-3 sm:pt-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-[12px] font-medium text-[#0A0A0A] sm:text-[13px]">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left transition-opacity hover:opacity-65"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <p className="mt-0.5 hidden truncate text-[11px] font-normal text-[#333333] sm:block">
                      {product.metal}
                    </p>
                  </div>
                  <p className="shrink-0 text-[11px] font-normal text-[#4A4A4A] sm:text-[12px] sm:font-medium sm:text-[#0A0A0A]">
                    {product.priceFormatted}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
