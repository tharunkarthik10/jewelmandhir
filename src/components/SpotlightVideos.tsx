import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { CategoryId } from '../data/jewellery'

interface SpotlightVideosProps {
  onSelectCategory: (category: CategoryId) => void
}

interface SpotlightChapter {
  id: string
  index: string
  kicker: string
  headline: string
  cta: string
  category: CategoryId
  video: string
  poster: string
}

const CHAPTERS: SpotlightChapter[] = [
  {
    id: 'spotlight-part-1',
    index: '01',
    kicker: 'Go Ahead',
    headline: 'TAKE THE SPOTLIGHT',
    cta: 'VIEW OUR COLLECTION',
    category: 'earrings',
    video: '/videos/spotlight-part1.mp4',
    poster: '/images/hero-video-poster.jpg',
  },
  {
    id: 'spotlight-part-2',
    index: '02',
    kicker: 'Curated by Raghav',
    headline: 'CRAFTED FOR ROYALTY',
    cta: 'EXPLORE HERITAGE GOLD',
    category: 'engagement',
    video: '/videos/spotlight-part2.mp4',
    poster: '/images/spotlight-part2-poster.jpg',
  },
]

export function SpotlightVideos({ onSelectCategory }: SpotlightVideosProps) {
  const containerRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Smooth spring-driven subtle zoom-IN (1.0 -> 1.05) so edges stay 100% full-bleed with zero black frame
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.0005,
  })

  const chapter1Zoom = useTransform(smoothProgress, [0, 1], [1, 1.05])

  return (
    <section
      id="spotlight"
      ref={containerRef}
      aria-label="Jewel Mandhir campaign films"
      className="relative w-full overflow-x-clip bg-white"
    >
      {/* Chapter 01 (First 10s of IMG_0846.mp4) — Full-Bleed Sticky */}
      <div className="sticky top-[66px] z-10 h-[calc(100vh-66px)] min-h-[560px] w-full overflow-hidden bg-white">
        <motion.div
          style={{ scale: chapter1Zoom }}
          className="relative h-full w-full origin-center will-change-transform"
        >
          <video
            src={CHAPTERS[0].video}
            poster={CHAPTERS[0].poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center"
          />

          {/* Soft Warm-Dark Bottom-Left Readability Feather */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#1C140E]/55 via-[#1C140E]/12 to-transparent"
          />

          <div className="absolute inset-x-6 bottom-12 z-10 flex items-end justify-between sm:inset-x-10 sm:bottom-16 lg:inset-x-14 lg:bottom-20">
            <div>
              <p className="text-base font-light tracking-[0.02em] text-white/95 sm:text-lg">
                {CHAPTERS[0].kicker}
              </p>
              <h2 className="mt-1.5 text-3xl leading-[1.06] font-semibold tracking-[0.04em] text-white uppercase sm:text-5xl lg:text-[54px]">
                {CHAPTERS[0].headline}
              </h2>
              <button
                type="button"
                onClick={() => onSelectCategory(CHAPTERS[0].category)}
                className="mt-5 inline-block border-b border-white pb-1.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-opacity hover:opacity-75 sm:text-[13px]"
              >
                {CHAPTERS[0].cta}
              </button>
            </div>

            <span className="hidden text-xs font-light tracking-[0.22em] text-white/85 sm:inline">
              {CHAPTERS[0].index} / 02
            </span>
          </div>
        </motion.div>
      </div>

      {/* Chapter 02 (Second 10s of IMG_0846.mp4) — Glides Smoothly From Bottom Up Over Chapter 01 */}
      <div className="sticky top-[66px] z-20 h-[calc(100vh-66px)] min-h-[560px] w-full overflow-hidden bg-white">
        <div className="relative h-full w-full">
          <video
            src={CHAPTERS[1].video}
            poster={CHAPTERS[1].poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center"
          />

          {/* Soft Warm-Dark Bottom-Left Readability Feather */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#1C140E]/55 via-[#1C140E]/12 to-transparent"
          />

          {/* Seamless 10-Stop Eased Bottom White Dissolve (Zero Banding) */}
          <div
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.94) 12%, rgba(255,255,255,0.82) 25%, rgba(255,255,255,0.65) 38%, rgba(255,255,255,0.46) 52%, rgba(255,255,255,0.28) 66%, rgba(255,255,255,0.14) 79%, rgba(255,255,255,0.05) 90%, rgba(255,255,255,0) 100%)',
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32"
          />

          <div className="absolute inset-x-6 bottom-20 z-10 flex items-end justify-between sm:inset-x-10 sm:bottom-24 lg:inset-x-14 lg:bottom-28">
            <div>
              <p className="text-base font-light tracking-[0.02em] text-white/95 sm:text-lg">
                {CHAPTERS[1].kicker}
              </p>
              <h2 className="mt-1.5 text-3xl leading-[1.06] font-semibold tracking-[0.04em] text-white uppercase sm:text-5xl lg:text-[54px]">
                {CHAPTERS[1].headline}
              </h2>
              <button
                type="button"
                onClick={() => onSelectCategory(CHAPTERS[1].category)}
                className="mt-5 inline-block border-b border-white pb-1.5 text-xs font-medium tracking-[0.14em] text-white uppercase transition-opacity hover:opacity-75 sm:text-[13px]"
              >
                {CHAPTERS[1].cta}
              </button>
            </div>

            <span className="hidden text-xs font-light tracking-[0.22em] text-white/85 sm:inline">
              {CHAPTERS[1].index} / 02
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
