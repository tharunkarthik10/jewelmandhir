import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

export function EditorialAtelier() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section
      id="atelier"
      className="flex w-full scroll-mt-[116px] flex-col justify-center bg-white py-12 sm:py-16 lg:min-h-[80vh] lg:py-20"
    >
      <div className="w-full px-4 sm:px-6 lg:px-4">
        {/* Mobile & Tablet Compact Editorial Spread (< lg) */}
        <div className="mx-auto max-w-xl space-y-6 lg:hidden">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[10px] font-medium tracking-[0.26em] text-[#555555] uppercase">
              About the house
            </p>
            <h2 className="mt-2.5 text-[28px] leading-[1.16] font-light tracking-[-0.02em] text-[#0A0A0A] sm:text-[34px]">
              Jewellery that never competes with your presence
            </h2>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-4 inline-block text-xs font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/50 underline-offset-[5px] transition-opacity hover:opacity-65"
            >
              {expanded ? 'Show less' : 'Learn more'}
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="mt-4 text-sm leading-relaxed font-normal text-[#222222]">
                    Founded and curated personally by Raghav, Jewel Mandhir pairs serene
                    modern proportions with generational Indian goldsmithing. Every piece is
                    BIS 916 HUID hallmarked, accompanied by independent IGI or GIA diamond
                    certification, and backed by lifetime salon care.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Magazine 7/5 Side-by-Side Photo Spread on Mobile */}
          <div className="grid grid-cols-12 items-stretch gap-3">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-7 overflow-hidden bg-[#F7F7F7]"
            >
              <img
                src="/images/collection-pendant.jpg"
                alt="Pear-cut diamond halo pendant resting on warm alabaster silk at Jewel Mandhir"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-5 flex flex-col justify-between gap-2.5"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#F7F8FA]">
                <img
                  src="/images/min-cat-bracelet.jpg"
                  alt="Delicate diamond station bracelet crafted at Jewel Mandhir"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <p className="text-[11px] leading-relaxed font-light text-[#404040]">
                Hand-finished in 18K &amp; 22K gold. Private appointments daily.
              </p>
            </motion.div>
          </div>

          {/* Crisp Mobile 3-Column Hallmark Strip */}
          <dl className="grid grid-cols-3 gap-3 border-t border-[#EAEAEA] pt-5 text-center">
            <div>
              <dt className="text-[12px] font-semibold text-[#0A0A0A]">BIS 916</dt>
              <dd className="mt-0.5 text-[11px] font-normal text-[#555555]">HUID Gold</dd>
            </div>
            <div className="border-x border-[#EFEFEF]">
              <dt className="text-[12px] font-semibold text-[#0A0A0A]">IGI / GIA</dt>
              <dd className="mt-0.5 text-[11px] font-normal text-[#555555]">Certified</dd>
            </div>
            <div>
              <dt className="text-[12px] font-semibold text-[#0A0A0A]">By Raghav</dt>
              <dd className="mt-0.5 text-[11px] font-normal text-[#555555]">Private Salon</dd>
            </div>
          </dl>
        </div>

        {/* Desktop Full-Width 3-Column Brand Story (lg+) */}
        <div className="hidden grid-cols-12 gap-5 lg:grid">
          {/* Column 1 (Left): Pure White Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-4 flex flex-col justify-between bg-white p-8"
          >
            <div>
              <p className="text-[10px] font-medium tracking-[0.26em] text-[#555555] uppercase">
                About the house
              </p>
              <h2 className="mt-3 text-[40px] leading-[1.16] font-light tracking-[-0.02em] text-[#0A0A0A]">
                Jewellery that never
                <br />
                competes with
                <br />
                your presence
              </h2>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-5 inline-block text-xs font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/50 underline-offset-[5px] transition-opacity hover:opacity-65"
              >
                {expanded ? 'Show less' : 'Learn more'}
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="mt-4 max-w-sm text-sm leading-relaxed font-normal text-[#222222]">
                      Founded and curated personally by Raghav, Jewel Mandhir pairs serene
                      modern proportions with generational Indian goldsmithing. Every piece is
                      BIS 916 HUID hallmarked, accompanied by independent IGI or GIA diamond
                      certification, and backed by lifetime salon care.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <dl className="mt-10 grid max-w-sm grid-cols-3 gap-4 border-t border-[#E5E5E5] pt-6">
              <div>
                <dt className="text-[12px] font-semibold text-[#0A0A0A]">BIS 916</dt>
                <dd className="mt-0.5 text-[11px] font-normal text-[#333333]">HUID Gold</dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold text-[#0A0A0A]">IGI / GIA</dt>
                <dd className="mt-0.5 text-[11px] font-normal text-[#333333]">Certified</dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold text-[#0A0A0A]">By Raghav</dt>
                <dd className="mt-0.5 text-[11px] font-normal text-[#333333]">Private Salon</dd>
              </div>
            </dl>
          </motion.div>

          {/* Column 2 (Center): Large Editorial Portrait Feature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-5"
          >
            <div className="aspect-[4/4.6] w-full overflow-hidden bg-[#F7F7F7]">
              <img
                src="/images/collection-pendant.jpg"
                alt="Pear-cut diamond halo pendant resting on warm alabaster silk at Jewel Mandhir"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          {/* Column 3 (Right): Bottom-Aligned Studio Detail Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-3 flex flex-col justify-end"
          >
            <div className="aspect-square w-full overflow-hidden bg-[#F7F8FA]">
              <img
                src="/images/min-cat-bracelet.jpg"
                alt="Delicate diamond station bracelet crafted at Jewel Mandhir"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.05]"
              />
            </div>
            <p className="mt-3 px-1 text-xs leading-relaxed font-normal text-[#0A0A0A]">
              Hand-finished in 18K &amp; 22K gold. Private salon appointments with Raghav
              available daily.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
