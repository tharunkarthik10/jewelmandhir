import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { type MouseEvent, useRef, useState } from 'react'
import type { CategoryId } from '../data/jewellery'

interface CategoryBentoProps {
  onSelectCategory: (category: CategoryId) => void
}

interface GallerySlide {
  id: string
  title: string
  subtitle: string
  category: CategoryId
  image: string
  alt: string
}

const EDITORIAL_SLIDES: GallerySlide[] = [
  {
    id: 'solitaire-sculpt',
    title: 'Engagement Solitaires',
    subtitle: '18K Champagne Gold · IGI VVS1',
    category: 'engagement',
    image: '/images/collection-solitaire.jpg',
    alt: 'Oval-cut solitaire diamond ring on warm sunlit travertine stone',
  },
  {
    id: 'emerald-kadas',
    title: 'Heritage Bracelets',
    subtitle: '22K Gold · Zambian Emeralds & Polki',
    category: 'bracelets',
    image: '/images/collection-emerald.jpg',
    alt: 'Stacked 22K gold bangles with Zambian emeralds and polki diamonds',
  },
  {
    id: 'kundan-choker',
    title: 'Bridal Necklaces',
    subtitle: '22K BIS 916 Gold · Jadau Kundan',
    category: 'necklaces',
    image: '/images/collection-bridal.jpg',
    alt: 'Handcrafted 22K gold and Kundan bridal choker necklace',
  },
  {
    id: 'temple-jhumkas',
    title: 'Heirloom Earrings',
    subtitle: '22K Antique Nakshi · South Sea Pearls',
    category: 'earrings',
    image: '/images/collection-jhumka.jpg',
    alt: '22K antique temple gold jhumka earrings with pearl drops',
  },
  {
    id: 'pear-pendant',
    title: 'Everyday Fine',
    subtitle: '18K Rose-Champagne Gold · Pear Halo',
    category: 'necklaces',
    image: '/images/collection-pendant.jpg',
    alt: 'Pear-cut diamond halo pendant resting on warm alabaster silk',
  },
  {
    id: 'rani-haar',
    title: 'Royal Rani Haar',
    subtitle: '22K Filigree Gold · Burmese Rubies',
    category: 'necklaces',
    image: '/images/collection-haar.jpg',
    alt: 'Layered 22K gold Rani Haar bridal necklace on dark stone plinth',
  },
  {
    id: 'bamboo-bands',
    title: 'Minimalist Rings',
    subtitle: '22K Sculpted Bands · Daily Permanence',
    category: 'rings',
    image: '/images/min-editorial.jpg',
    alt: 'Minimalist 18K gold bands balanced on sculptural stems',
  },
  {
    id: 'atelier-karigar',
    title: 'Bespoke Atelier',
    subtitle: 'Hand-Set by Master Karigars',
    category: 'all',
    image: '/images/atelier-craft.jpg',
    alt: 'Master jeweller hand-setting a gemstone into a 22K gold necklace',
  },
]

export function CategoryBento({ onSelectCategory }: CategoryBentoProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false })

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollerRef.current
    if (!el) return
    const distance = Math.max(320, el.clientWidth * 0.55)
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    })
  }

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    const el = scrollerRef.current
    if (!el) return
    setDragging(true)
    dragState.current = {
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    }
  }

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!dragging || !scrollerRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollerRef.current.offsetLeft
    const walk = (x - dragState.current.startX) * 1.35
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true
    }
    scrollerRef.current.scrollLeft = dragState.current.scrollLeft - walk
  }

  const handleMouseUpOrLeave = () => {
    setDragging(false)
  }

  return (
    <section
      id="categories"
      aria-label="Elegance in Every Detail horizontal showcase"
      className="w-full scroll-mt-[116px] overflow-hidden bg-gradient-to-b from-white via-[#F6F6F6] to-white pt-[10vh] pb-10 sm:pt-[11vh] sm:pb-14"
    >
      {/* Oversized Edge-to-Edge Editorial Display Headline (Matches Reference Image 2) */}
      <div className="flex w-full items-end justify-between gap-4 px-2 pb-5 sm:px-4 sm:pb-7">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(1.85rem,3.6vw,3.4rem)] leading-[1.04] font-normal tracking-[-0.02em] text-[#0A0A0A]"
        >
          Elegance in Every Detail,{' '}
          <span className="italic">Luxury</span>
        </motion.h2>

        {/* Minimal Horizontal Scroll Controls */}
        <div className="hidden shrink-0 items-center gap-2 pb-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label="Scroll gallery left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4D4D4] bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 stroke-[1.5]" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label="Scroll gallery right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4D4D4] bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
          >
            <ArrowRight className="h-4 w-4 stroke-[1.5]" />
          </button>
        </div>
      </div>

      {/* Seamless Full-Bleed Horizontally Scrollable Image Strip (Zero Gaps Between Panels) */}
      <div
        ref={scrollerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className={`no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto select-none ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {EDITORIAL_SLIDES.map((slide) => (
          <article
            key={slide.id}
            onClick={() => {
              if (!dragState.current.moved) {
                onSelectCategory(slide.category)
              }
            }}
            className="group relative h-[54vh] min-h-[400px] max-h-[620px] w-[82vw] shrink-0 snap-start overflow-hidden bg-[#1A1A1A] sm:w-[46vw] lg:w-[29vw] xl:w-[26vw]"
          >
            <img
              src={slide.image}
              alt={slide.alt}
              draggable={false}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.06]"
            />

            {/* Subtle Hover-Reveal Editorial Caption so Photography Dominates Like Reference Image 2 */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-medium tracking-[0.2em] text-white/80 uppercase">
                  {slide.subtitle}
                </p>
                <h3 className="font-display mt-1 text-2xl font-normal text-white">
                  {slide.title}
                </h3>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#0A0A0A] opacity-0 transition-all duration-300 group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4 stroke-[1.6]" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
