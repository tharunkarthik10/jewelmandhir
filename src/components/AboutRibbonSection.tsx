import { motion } from 'framer-motion'

export function AboutRibbonSection() {
  return (
    <section
      id="about-us"
      aria-label="About Jewel Mandhir"
      className="relative w-full scroll-mt-[116px] overflow-hidden bg-gradient-to-b from-white via-[#F5F5F4] to-white py-12 sm:py-18 lg:py-28"
    >
      {/* Desktop Wide Sweeping Curve (Hidden on Mobile so It Never Squishes) */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      >
        <motion.path
          d="M -20 90 C 90 360, 210 530, 440 515 C 690 495, 920 110, 1185 65 C 1365 35, 1395 280, 1320 545 C 1245 805, 1020 865, 865 755 C 745 670, 960 475, 1460 355"
          stroke="#111111"
          strokeWidth="1.05"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 0.82 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 2.3, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      {/* Dedicated Mobile Portrait Curve (Natural Proportions, Zero Squishing) */}
      <svg
        viewBox="0 0 440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full lg:hidden"
      >
        <motion.path
          d="M -16 140 C 85 110, 185 210, 320 170 C 400 145, 435 230, 395 340 C 345 475, 75 510, 45 640 C 20 745, 195 795, 456 710"
          stroke="#111111"
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 0.45 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 2.0, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10">
        {/* Top-Center ABOUT US */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7 flex flex-col items-center text-center sm:mb-10 lg:mb-12"
        >
          <p className="font-display text-lg font-medium tracking-[0.28em] text-[#0A0A0A] uppercase sm:text-xl lg:text-2xl">
            About Us
          </p>
        </motion.div>

        {/* Mobile / Tablet Editorial Layout (< lg) */}
        <div className="mx-auto max-w-xl space-y-6 lg:hidden">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-center text-[34px] leading-[1.06] font-normal tracking-[-0.02em] text-[#0A0A0A] sm:text-[42px]"
          >
            Where Timeless Elegance
            <br />
            Meets Your Style.
          </motion.h2>

          {/* Clean 1 + 2 Editorial Collage on Mobile */}
          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-[4/4.2] w-full overflow-hidden bg-white shadow-[0_14px_34px_rgba(0,0,0,0.07)]"
            >
              <img
                src="/images/collection-bridal.jpg"
                alt="Handcrafted 22K gold and Kundan bridal choker at Jewel Mandhir"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>

            <div className="grid grid-cols-2 gap-3">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-[4/4.6] w-full overflow-hidden bg-white shadow-[0_12px_28px_rgba(0,0,0,0.06)]"
              >
                <img
                  src="/images/collection-jhumka.jpg"
                  alt="22K antique temple gold jhumkas crafted at Jewel Mandhir"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-[4/4.6] w-full overflow-hidden bg-white shadow-[0_12px_28px_rgba(0,0,0,0.06)]"
              >
                <img
                  src="/images/collection-solitaire.jpg"
                  alt="IGI-certified oval solitaire diamond ring curated by Raghav"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="px-1 text-center text-[14px] leading-[1.78] font-light text-[#1A1A1A] italic"
          >
            Curated personally by Raghav, Jewel Mandhir celebrates generations of fine
            goldsmithing reimagined for contemporary grace. Every BIS 916 gold heirloom
            and IGI-certified diamond is selected to endure with quiet, unmistakable
            radiance.
          </motion.p>
        </div>

        {/* Desktop Staggered 3-Column Editorial Showcase (lg+) */}
        <div className="mx-auto hidden max-w-[1440px] grid-cols-12 items-center gap-6 lg:grid">
          {/* Left Column: Sculptural Serif Headline + Lower-Left Portrait */}
          <div className="col-span-4 flex flex-col justify-between gap-8 pr-4">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[54px] leading-[1.03] font-normal tracking-[-0.025em] text-[#0A0A0A]"
            >
              Where Timeless
              <br />
              Elegance Meets
              <br />
              Your Style.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mr-4 ml-auto w-full max-w-[300px] overflow-hidden bg-white shadow-[0_14px_36px_rgba(0,0,0,0.06)]"
            >
              <img
                src="/images/collection-jhumka.jpg"
                alt="22K antique temple gold jhumkas crafted at Jewel Mandhir"
                loading="lazy"
                className="aspect-[4/4.5] w-full object-cover object-center transition-transform duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
              />
            </motion.div>
          </div>

          {/* Center Column: Dominant Tall Focal Editorial Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-4"
          >
            <div className="mx-auto aspect-[3/4] w-full max-w-[460px] overflow-hidden bg-white shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              <img
                src="/images/collection-bridal.jpg"
                alt="Handcrafted 22K gold and Kundan bridal choker at Jewel Mandhir"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
              />
            </div>
          </motion.div>

          {/* Right Column: Upper-Right Portrait + Lower-Right Italic Narrative */}
          <div className="col-span-4 flex flex-col justify-between gap-8 pl-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="ml-4 w-full max-w-[300px] overflow-hidden bg-white shadow-[0_14px_36px_rgba(0,0,0,0.06)]"
            >
              <img
                src="/images/collection-solitaire.jpg"
                alt="IGI-certified oval solitaire diamond ring curated by Raghav"
                loading="lazy"
                className="aspect-[4/4.6] w-full object-cover object-center transition-transform duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="-ml-6 max-w-md text-[15px] leading-[1.75] font-light text-[#0A0A0A] italic"
            >
              Curated personally by Raghav, Jewel Mandhir celebrates generations of fine
              goldsmithing reimagined for contemporary grace. Every BIS 916 gold heirloom
              and IGI-certified diamond is selected to endure with quiet, unmistakable
              radiance.
            </motion.p>
          </div>
        </div>

        {/* Bottom-Center Read More Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex justify-center sm:mt-12 lg:mt-14"
        >
          <a
            href="#atelier"
            className="font-display inline-flex items-center justify-center bg-[#15241E] px-11 py-3 text-[15px] font-normal tracking-[0.06em] text-white transition-colors duration-300 hover:bg-[#0A0A0A]"
          >
            Read More
          </a>
        </motion.div>
      </div>
    </section>
  )
}
