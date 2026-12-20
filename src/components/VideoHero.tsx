import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

export function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    vid.muted = true
    void vid.play().catch(() => {
      // Ignore autoplay rejections when browser restricts background tabs
    })
  }, [])

  return (
    <section
      id="top"
      aria-label="Jewel Mandhir flagship film showcase"
      className="relative flex h-[calc(100vh-112px)] min-h-[560px] max-h-[880px] w-full flex-col justify-between overflow-hidden bg-white"
    >
      {/* Full-Bleed Muted 10-Second Autoplaying Hero Video */}
      <video
        ref={videoRef}
        src="/videos/hero-jewel.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/hero-video-poster.jpg"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Soft Side Feathering */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F9F4EC]/38 via-transparent to-[#F9F4EC]/32"
      />

      {/* Seamless 10-Stop Eased Bottom White Dissolve */}
      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0.94) 12%, rgba(255,255,255,0.82) 25%, rgba(255,255,255,0.65) 38%, rgba(255,255,255,0.46) 52%, rgba(255,255,255,0.28) 66%, rgba(255,255,255,0.14) 79%, rgba(255,255,255,0.05) 90%, rgba(255,255,255,0) 100%)',
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
      />

      {/* Balanced Editorial Typography Framing the Centered Gold Jhumkas */}
      <div className="relative z-10 flex h-full w-full flex-col justify-between px-4 pt-5 pb-7 sm:px-6 sm:pt-6 sm:pb-8 lg:px-8 lg:pt-7 lg:pb-8">
        {/* Upper-Left Borderless Square Typographic Lockup: Since / 1990 */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex flex-col items-start select-none"
        >
          <p className="mb-2 text-[9px] font-medium tracking-[0.26em] text-[#1C1613]/75 uppercase sm:text-[10px]">
            Temple of Radiant Elegance
          </p>

          <div
            aria-label="Since 1990"
            className="flex w-[98px] flex-col gap-1 text-[#1C1613] drop-shadow-[0_2px_14px_rgba(255,255,255,0.4)] sm:w-[116px] lg:w-[134px]"
          >
            <div
              aria-hidden="true"
              className="font-display flex w-full justify-between text-[32px] leading-[0.88] font-normal sm:text-[38px] lg:text-[44px]"
            >
              <span>S</span>
              <span>i</span>
              <span>n</span>
              <span>c</span>
              <span>e</span>
            </div>
            <div
              aria-hidden="true"
              className="font-condensed flex w-full justify-between text-[32px] leading-[0.88] font-normal sm:text-[36px] lg:text-[44px]"
            >
              <span>1</span>
              <span>9</span>
              <span>9</span>
              <span>0</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Row: Lower-Left Editorial Copy + Lower-Right Stacked JEWEL MANDHIR */}
        <div className="mt-auto flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[290px] sm:max-w-[310px]"
          >
            <div className="mb-3.5 h-[1px] w-10 bg-[#1C1613]/35" aria-hidden="true" />
            <p className="relative top-[2px] text-[13px] leading-[1.7] font-normal text-[#1C1613] sm:text-[14px]">
              A modern interpretation of Classic elegance — Delicate form, soft glow, and
              pieces designed to become part of your everyday rituals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="self-end text-right"
          >
            <h1 className="font-display text-[clamp(2.3rem,4.6vw,4.5rem)] leading-[0.92] font-normal tracking-[0.06em] text-[#1C1613] uppercase select-none drop-shadow-[0_2px_18px_rgba(255,255,255,0.45)]">
              Jewel
              <br />
              Mandhir
            </h1>
            <p className="mt-3 text-[10px] font-medium tracking-[0.26em] text-[#1C1613]/75 uppercase">
              Curated by Raghav · BIS 916 Gold
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
