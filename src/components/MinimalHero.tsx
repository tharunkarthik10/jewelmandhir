import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef, useState } from 'react'
import type { CategoryId } from '../data/jewellery'
import { cn } from '../lib/utils'

interface MinimalHeroProps {
  onExploreCatalog: () => void
  onSelectCategory: (category: CategoryId) => void
}

interface HeroPanel {
  index: string
  eyebrow: string
  title: string
  subtitle: string
  spec: string
  cta: string
  category: CategoryId
  image: string
  alt: string
}

const HERO_PANELS: HeroPanel[] = [
  {
    index: '01',
    eyebrow: 'Heritage Atelier',
    title: 'Sculpted 22K Bridal Gold',
    subtitle:
      'Hand-chiseled temple nakshi motifs and heirloom silhouettes crafted to be passed across generations.',
    spec: 'BIS 916 HUID · Pure 22K Gold',
    cta: 'Explore heritage',
    category: 'earrings',
    image: '/images/collection-jhumka.jpg',
    alt: 'Handcrafted 22K antique temple gold jhumkas on travertine stone',
  },
  {
    index: '02',
    eyebrow: 'Certified Solitaires',
    title: 'Architectural Natural Diamonds',
    subtitle:
      'Hand-selected oval and pear solitaires set in whisper-thin cathedral pavé bands, reviewed personally by Raghav.',
    spec: 'IGI & GIA Certified · EF–VVS',
    cta: 'Explore solitaires',
    category: 'engagement',
    image: '/images/collection-solitaire.jpg',
    alt: 'Oval-cut natural solitaire diamond ring in 18K champagne gold',
  },
  {
    index: '03',
    eyebrow: 'Everyday Radiance',
    title: 'Whisper-Fine Modern Classics',
    subtitle:
      'Luminous 18K gold pendants, station bracelets, and clean diamond halos designed to move effortlessly with you.',
    spec: '18K Gold · Lifetime Salon Care',
    cta: 'Explore fine gold',
    category: 'necklaces',
    image: '/images/collection-pendant.jpg',
    alt: 'Pear-cut diamond halo pendant resting on warm alabaster silk',
  },
]

const ACCORDION_SPRING = {
  type: 'spring' as const,
  stiffness: 120,
  damping: 26,
  mass: 0.85,
}

export function MinimalHero({
  onExploreCatalog,
  onSelectCategory,
}: MinimalHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const deckRef = useRef<HTMLDivElement>(null)
  const isDeckInView = useInView(deckRef, { once: true, amount: 'some' })

  return (
    <section
      id="featured-showcase"
      className="w-full scroll-mt-[116px] bg-white pt-[10vh] pb-10 sm:pt-[11vh] sm:pb-14"
      aria-label="Featured Jewel Mandhir collections"
    >
      <div className="w-full px-2 sm:px-3 lg:px-4">
        {/* Clean Minimal Header Strip Above Expanding Panels */}
        <div className="relative z-20 mb-5 flex flex-col gap-2.5 bg-white px-1 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#555555] uppercase">
              Jewel Mandhir · Curated by Raghav
            </p>
            <h2 className="mt-1 text-[26px] leading-[1.14] font-light tracking-[-0.02em] text-[#0A0A0A] sm:text-[34px] lg:text-[38px]">
              Jewellery that becomes a part of you
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-5"
          >
            <div
              className="flex items-center gap-3 text-[12px] tracking-[0.14em]"
              aria-label="Select featured showcase"
            >
              {HERO_PANELS.map((panel, idx) => {
                const isCurrent = activeIndex === idx
                return (
                  <button
                    key={panel.index}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      'pb-0.5 transition-colors duration-200',
                      isCurrent
                        ? 'border-b-2 border-[#0A0A0A] font-medium text-[#0A0A0A]'
                        : 'text-[#666666] hover:text-[#0A0A0A]',
                    )}
                  >
                    {panel.index}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={onExploreCatalog}
              className="text-xs font-medium text-[#0A0A0A] underline decoration-[#0A0A0A]/50 underline-offset-[5px] transition-opacity hover:opacity-65"
            >
              Go to catalog
            </button>
          </motion.div>
        </div>

        {/* Full-Width 3-Card Expanding Accordion (Single animate Driven by useInView + overflow-hidden) */}
        <div
          ref={deckRef}
          className="flex w-full flex-col gap-2.5 overflow-hidden lg:h-[calc(100vh-220px)] lg:min-h-[500px] lg:max-h-[720px] lg:flex-row lg:gap-3"
        >
          {HERO_PANELS.map((panel, idx) => {
            const isActive = activeIndex === idx
            return (
              <motion.article
                key={panel.index}
                initial={{
                  opacity: 0,
                  y: -48,
                  flexGrow: idx === 0 ? 2.8 : 0.85,
                }}
                animate={{
                  opacity: isDeckInView ? 1 : 0,
                  y: isDeckInView ? 0 : -48,
                  flexGrow: isActive ? 2.8 : 0.85,
                }}
                transition={{
                  opacity: {
                    duration: 1.1,
                    delay: 0.1 + idx * 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  },
                  y: {
                    duration: 1.35,
                    delay: 0.1 + idx * 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  },
                  flexGrow: ACCORDION_SPRING,
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'group relative shrink-0 cursor-pointer overflow-hidden bg-[#F5F5F5] will-change-transform lg:h-full lg:shrink lg:basis-0',
                  'transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:transition-none',
                  isActive
                    ? 'h-[390px] sm:h-[450px] lg:h-full'
                    : 'h-[108px] sm:h-[124px] lg:h-full',
                )}
              >
                <motion.img
                  src={panel.image}
                  alt={panel.alt}
                  animate={{
                    scale: isActive ? 1.0 : 1.06,
                    filter: isActive ? 'brightness(1)' : 'brightness(0.92)',
                  }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
                />

                <div
                  className={cn(
                    'pointer-events-none absolute inset-0 transition-opacity duration-500',
                    isActive
                      ? 'bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100'
                      : 'bg-gradient-to-t from-black/72 via-black/25 to-black/10 opacity-95',
                  )}
                />

                {/* Top-Left Index & Ice-Blue Hairline Accent */}
                <div className="absolute top-5 left-5 z-10 flex items-center gap-3 sm:top-6 sm:left-6">
                  <span className="text-[11px] font-medium tracking-[0.22em] text-white">
                    {panel.index}
                  </span>
                  <motion.span
                    animate={{ width: isActive ? 36 : 14 }}
                    transition={ACCORDION_SPRING}
                    className="h-[1.5px] bg-white/80"
                  />
                  <motion.span
                    animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -6 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[10px] font-medium tracking-[0.22em] whitespace-nowrap text-white uppercase"
                  >
                    {panel.eyebrow}
                  </motion.span>
                </div>

                {/* Narrow Panel Clean Label */}
                <motion.div
                  aria-hidden={isActive}
                  animate={{ opacity: isActive ? 0 : 1, y: isActive ? 8 : 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    'absolute inset-x-5 bottom-5 z-10 flex items-end justify-between sm:inset-x-6 sm:bottom-6',
                    isActive && 'pointer-events-none',
                  )}
                >
                  <p className="text-sm font-light tracking-[-0.01em] text-white sm:text-base">
                    {panel.eyebrow}
                  </p>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white" />
                </motion.div>

                {/* Active Expanded Panel Content */}
                <motion.div
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 16,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: isActive ? 0.12 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={cn(
                    'absolute inset-x-6 bottom-6 z-10 max-w-xl sm:inset-x-8 sm:bottom-8 lg:inset-x-10 lg:bottom-9',
                    !isActive && 'pointer-events-none',
                  )}
                >
                  <p className="text-[10px] font-medium tracking-[0.22em] text-white/80 uppercase">
                    {panel.spec}
                  </p>
                  <h2 className="mt-2 text-2xl leading-[1.14] font-light tracking-[-0.015em] text-white sm:text-3xl lg:text-[38px]">
                    {panel.title}
                  </h2>
                  <p className="mt-2.5 max-w-md text-xs leading-relaxed font-light text-white/90 sm:text-sm">
                    {panel.subtitle}
                  </p>

                  <div className="mt-5 flex items-center gap-6">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelectCategory(panel.category)
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.04em] text-white underline decoration-white/70 underline-offset-[5px] transition-opacity hover:opacity-80"
                    >
                      {panel.cta}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href="#appointment"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-light text-white/85 transition-colors hover:text-white"
                    >
                      Book viewing
                    </a>
                  </div>
                </motion.div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
