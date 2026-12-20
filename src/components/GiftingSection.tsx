import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { CategoryId } from '../data/jewellery'

interface GiftingSectionProps {
  onSelectCategory: (category: CategoryId) => void
  onBookGifting: (noteText: string) => void
}

export function GiftingSection({
  onSelectCategory,
  onBookGifting,
}: GiftingSectionProps) {
  return (
    <section
      id="gifting"
      aria-label="Gifting and More"
      className="w-full scroll-mt-[116px] bg-white pt-[10vh] pb-14 sm:pt-[11vh] sm:pb-18"
    >
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-12">
        {/* Section Title Aligned Cleanly on the Left Grid Axis */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-12"
        >
          <h2 className="font-display text-3xl font-normal tracking-[0.04em] text-[#0A0A0A] sm:text-4xl lg:text-[44px]">
            Gifting &amp; More
          </h2>
        </motion.div>

        {/* items-stretch ensures Left Coupon and Right Description/CTA share exact top & bottom lines */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Half: Geometrically Balanced Borderless Coupon */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="grid aspect-[16/10.4] w-full grid-cols-2 overflow-hidden bg-white">
              {/* Left Coupon Photo */}
              <div className="h-full w-full overflow-hidden rounded-2xl bg-[#EAE2D7]">
                <img
                  src="/images/coupon-butterfly.jpg"
                  alt="Diamond butterfly pendant on champagne silk"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Right Coupon Ticket — Symmetric Around Vertical Notch Centerline */}
              <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-2xl bg-[#EFEBE6] px-6 py-10 text-center text-[#1C1613] sm:px-8 sm:py-12">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full bg-white"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full bg-white"
                />

                <div className="my-auto flex flex-col items-center">
                  <p className="text-base font-light tracking-[0.14em] text-[#2A221C] uppercase sm:text-lg">
                    Sparkling
                  </p>
                  <p className="font-display mt-2 text-[clamp(3.2rem,5.8vw,5.2rem)] leading-[0.9] font-normal tracking-[-0.02em] text-[#1C1613] [font-variant-numeric:lining-nums]">
                    50%
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-2.5 text-[10px] font-medium tracking-[0.2em] text-[#2A221C] uppercase sm:text-[11px]">
                    <span>All Jewellery</span>
                    <span className="h-[1px] w-5 bg-[#2A221C]" aria-hidden="true" />
                    <span>Off</span>
                  </div>
                </div>

                <div className="pt-4 text-[10px] leading-[1.6] font-normal tracking-[0.2em] text-[#2A221C] uppercase sm:text-[11px]">
                  <p>Launch Day Offer</p>
                  <p>December 20, 2026.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Half: Flush Top Description + Flush Bottom CTA Sharing Exact Coupon Height */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-6 lg:pl-4"
          >
            {/* Top-Aligned Description Sharing Exact Starting Line With Coupon */}
            <div className="max-w-xl">
              <p className="text-base leading-[1.9] font-light text-[#1A1A1A] sm:text-[18px]">
                Whether celebrating a birthday, anniversary, wedding blessing, or milestone
                reward, every Jewel Mandhir gift is thoughtfully curated and presented in our
                signature keepsake box with full BIS 916 &amp; IGI certification.
              </p>
              <p className="mt-5 text-sm leading-[1.85] font-light text-[#555555]">
                Available as ready-to-gift diamond and 22K gold editions, custom-engraved
                heirlooms, or bespoke Jewel Mandhir Gift Cards redeemable in-salon.
              </p>
            </div>

            {/* Bottom-Aligned CTA Sharing Exact Ending Line With Coupon */}
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className="inline-flex items-center gap-2 bg-[#26160F] px-8 py-3.5 text-xs font-medium tracking-[0.16em] text-white uppercase transition-opacity hover:opacity-85"
              >
                <span>Explore Gifting</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onBookGifting(
                    'I would like to claim the Launch Day Gifting Offer or request a custom Jewel Mandhir Gift Card.',
                  )
                }
                className="py-3.5 text-xs font-medium tracking-[0.06em] text-[#0A0A0A] underline decoration-[#0A0A0A]/50 underline-offset-[5px] transition-opacity hover:opacity-65"
              >
                Request bespoke gift
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
