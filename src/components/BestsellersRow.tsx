import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { PRODUCTS, type Product } from '../data/jewellery'
import { cn } from '../lib/utils'

interface BestsellersRowProps {
  wishlistIds: string[]
  onToggleWishlist: (id: string) => void
  onSelectProduct: (product: Product) => void
  onViewAllCatalog: () => void
}

export function BestsellersRow({
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onViewAllCatalog,
}: BestsellersRowProps) {
  const bestsellers = PRODUCTS.filter((item) => item.bestseller)

  return (
    <section
      id="bestsellers"
      className="flex w-full scroll-mt-[116px] flex-col justify-center bg-white py-10 sm:py-14 lg:min-h-[76vh] lg:py-16"
    >
      <div className="w-full px-3 sm:px-4 lg:px-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 flex items-end justify-between gap-4 px-0.5 sm:mb-6 sm:px-1"
        >
          <div>
            <p className="text-[10px] font-medium tracking-[0.24em] text-[#555555] uppercase">
              Most Loved Pieces
            </p>
            <h2 className="mt-1 text-2xl font-light tracking-[-0.015em] text-[#0A0A0A] sm:text-3xl">
              Bestsellers
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAllCatalog}
            className="text-xs font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/50 underline-offset-[5px] transition-opacity hover:opacity-65"
          >
            View catalog
          </button>
        </motion.div>

        {/* Native 2-Column Mobile Boutique Grid -> 4-Column Desktop Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {bestsellers.map((product, index) => {
            const isSaved = wishlistIds.includes(product.id)
            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex h-full flex-col overflow-hidden bg-white"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F7F8FA]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`View details for ${product.name}`}
                    className="block h-full w-full"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.06]"
                    />
                  </button>

                  {/* Always Subtly Accessible on Touch Mobile, Hover-Reveal on Desktop */}
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      isSaved
                        ? `Remove ${product.name} from wishlist`
                        : `Save ${product.name} to wishlist`
                    }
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

                {/* Clean Mobile Stacked Caption -> Desktop Split Row */}
                <div className="mt-auto flex flex-col gap-0.5 bg-white px-1 pt-2.5 pb-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 sm:px-3 sm:pt-3">
                  <h3 className="truncate text-[12px] font-medium text-[#0A0A0A] sm:text-[13px]">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left transition-opacity hover:opacity-65"
                    >
                      {product.name}
                    </button>
                  </h3>
                  <p className="shrink-0 text-[11px] font-normal text-[#4A4A4A] sm:text-[12px] sm:text-[#0A0A0A]">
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
