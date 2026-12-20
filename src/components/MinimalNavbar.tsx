import { AnimatePresence, motion } from 'framer-motion'
import { Phone, Search, Users } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { CategoryId } from '../data/jewellery'
import { MEGA_MENU_ITEMS, type MegaMenuConfig, type MegaMenuLink } from '../data/megaMenu'
import { cn } from '../lib/utils'

interface MinimalNavbarProps {
  wishlistCount: number
  bagCount: number
  onOpenMenu: () => void
  onOpenSearch: () => void
  onSelectCategory: (category: CategoryId) => void
}

export function MinimalNavbar({
  wishlistCount,
  bagCount,
  onOpenMenu,
  onOpenSearch,
  onSelectCategory,
}: MinimalNavbarProps) {
  const [scrollShowSubNav, setScrollShowSubNav] = useState(true)
  const [headerHovered, setHeaderHovered] = useState(false)
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null)
  const lastScrollY = useRef(0)
  const closeTimerRef = useRef<number | null>(null)

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  useEffect(() => {
    lastScrollY.current = window.scrollY
    const onScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastScrollY.current

      if (currentY <= 40) {
        setScrollShowSubNav(true)
        lastScrollY.current = currentY
        return
      }

      if (delta > 8) {
        setScrollShowSubNav(false)
        setActiveMenuId(null)
        lastScrollY.current = currentY
      } else if (delta < -8) {
        setScrollShowSubNav(true)
        lastScrollY.current = currentY
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenuId(null)
        setHeaderHovered(false)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
      clearCloseTimer()
    }
  }, [])

  const isSubNavVisible = scrollShowSubNav || headerHovered || activeMenuId !== null
  const activeMenu: MegaMenuConfig | null =
    MEGA_MENU_ITEMS.find((item) => item.id === activeMenuId) ?? null

  const handleHeaderEnter = () => {
    clearCloseTimer()
    setHeaderHovered(true)
  }

  const handleHeaderLeave = () => {
    clearCloseTimer()
    closeTimerRef.current = window.setTimeout(() => {
      setHeaderHovered(false)
      setActiveMenuId(null)
    }, 140)
  }

  const handleNavTarget = (target: CategoryId | string, action: 'category' | 'anchor') => {
    setActiveMenuId(null)
    setHeaderHovered(false)
    if (action === 'category') {
      onSelectCategory(target as CategoryId)
    } else {
      const id = target.replace('#', '')
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleLinkClick = (link: MegaMenuLink) => {
    handleNavTarget(link.target, link.action)
  }

  return (
    <header
      onMouseEnter={handleHeaderEnter}
      onMouseLeave={handleHeaderLeave}
      className="fixed inset-x-0 top-0 z-40 border-b border-[#E8E8E8] bg-white/98 backdrop-blur-md"
    >
      {/* Row 1: Main Utility Bar */}
      <div className="mx-auto flex h-[66px] w-full items-center justify-between gap-3 px-3 sm:px-5 lg:px-6">
        {/* Left: Hamburger + Live Gold Rate */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-5 lg:flex-1">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label={`Open menu, bag (${bagCount}) and wishlist (${wishlistCount})`}
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[#0A0A0A] transition-colors hover:bg-[#F3F3F3]"
          >
            <span className="flex w-5 flex-col gap-[4px]" aria-hidden="true">
              <span className="h-[1.5px] w-5 bg-current" />
              <span className="h-[1.5px] w-4 bg-current" />
              <span className="h-[1.5px] w-5 bg-current" />
            </span>
            {bagCount + wishlistCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#26160F] px-1 text-[9px] font-semibold text-white">
                {bagCount + wishlistCount}
              </span>
            )}
          </button>

          <div className="hidden items-center gap-1.5 text-[13px] font-normal whitespace-nowrap text-[#0A0A0A] md:flex">
            <span>Gold Rate :</span>
            <span className="font-medium">24Kt Rate ₹12753/Gm</span>
          </div>
        </div>

        {/* Center: Split Official Jewel Mandhir Logo (Emblem + Height-Matched Wordmark) */}
        <a
          href="#top"
          aria-label="Jewel Mandhir — Temple of Radiant Elegance"
          className="flex shrink-0 items-center justify-center gap-2.5 py-1"
        >
          <img
            src="/images/logo-emblem.png"
            alt=""
            aria-hidden="true"
            className="h-10 w-auto object-contain sm:h-12"
          />
          <img
            src="/images/logo-wordmark.png"
            alt="Jewel Mandhir — Temple of Radiant Elegance"
            className="h-10 w-auto object-contain sm:h-12"
          />
        </a>

        {/* Right End: Search Bar & Direct Phone Number */}
        <div className="flex items-center justify-end gap-3 sm:gap-5 lg:flex-1">
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden items-center gap-2 rounded-full border border-transparent px-2.5 py-1.5 text-[13px] text-[#0A0A0A] transition-colors hover:border-[#E5E5E5] hover:bg-[#F7F7F7] md:inline-flex"
          >
            <Search className="h-4 w-4 stroke-[1.6] text-[#0A0A0A]" />
            <span className="max-w-[175px] truncate text-[#333333]">
              Search for Bridal Colle...
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search jewellery"
            className="p-1.5 text-[#0A0A0A] transition-colors hover:opacity-65 md:hidden"
          >
            <Search className="h-[18px] w-[18px] stroke-[1.6]" />
          </button>

          <a
            href="tel:+9118002124554"
            className="hidden items-center gap-1.5 text-[13px] font-normal whitespace-nowrap text-[#0A0A0A] transition-opacity hover:opacity-65 lg:inline-flex"
          >
            <Phone className="h-4 w-4 stroke-[1.5]" />
            <span>1800 212 4554</span>
          </a>
        </div>
      </div>

      {/* Row 2: Centered Category Bar (Appears on Scroll Up OR Hover Near Main Header) */}
      <nav
        aria-label="Jewellery categories"
        aria-hidden={!isSubNavVisible}
        className={cn(
          'w-full overflow-x-auto overflow-y-hidden bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          isSubNavVisible
            ? 'max-h-[45px] border-t border-[#EFEFEF] opacity-100'
            : 'pointer-events-none max-h-0 border-t-0 opacity-0',
        )}
      >
        <div className="mx-auto flex h-[44px] w-max min-w-full items-center justify-center gap-6 px-3 sm:gap-8 sm:px-5">
          {MEGA_MENU_ITEMS.map((item) => {
            const isActive = activeMenuId === item.id
            return (
              <button
                key={item.id}
                type="button"
                tabIndex={isSubNavVisible ? 0 : -1}
                onMouseEnter={() => {
                  clearCloseTimer()
                  setActiveMenuId(item.id)
                }}
                onFocus={() => setActiveMenuId(item.id)}
                onClick={() => handleNavTarget(item.target, item.action)}
                className={cn(
                  'relative inline-flex h-full shrink-0 items-center gap-1.5 text-[13px] font-normal whitespace-nowrap transition-colors',
                  isActive ? 'text-[#0A0A0A]' : 'text-[#0A0A0A] hover:opacity-70',
                )}
              >
                {item.withIcon && (
                  <Users className="h-3.5 w-3.5 stroke-[1.7] text-[#8B6B4A]" />
                )}
                <span>{item.label}</span>
                {/* Crisp Bottom Active Underline (Tiffany Style) */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 bottom-0 h-[2px] bg-[#0A0A0A] transition-transform duration-200',
                    isActive ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </button>
            )
          })}
        </div>
      </nav>

      {/* Subtle Invisible Hover-Proximity Zone Below Collapsed Main Header */}
      {!isSubNavVisible && (
        <div
          aria-hidden="true"
          onMouseEnter={handleHeaderEnter}
          className="absolute inset-x-0 top-full h-4 bg-transparent"
        />
      )}

      {/* Full-Width Differentiated Mega-Menu Dropdown (Out-of-Flow — Zero White Blink Glitch) */}
      <AnimatePresence>
        {activeMenu && isSubNavVisible && (
          <>
            {/* Dimmed Backdrop Separating Dropdown Cleanly From Page Content */}
            <motion.div
              key="mega-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onMouseEnter={handleHeaderLeave}
              onClick={() => {
                setActiveMenuId(null)
                setHeaderHovered(false)
              }}
              aria-hidden="true"
              className="fixed inset-x-0 top-[111px] bottom-0 z-30 hidden bg-black/20 backdrop-blur-[1.5px] md:block"
            />

            {/* Single Persistent Warm-Alabaster Mega-Menu Tray */}
            <motion.div
              key="mega-menu-shell"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={handleHeaderEnter}
              className="absolute inset-x-0 top-full z-40 hidden w-full border-t border-[#E6DFD5] border-b border-b-[#DDD5C8] bg-[#FAF8F5] shadow-[0_28px_65px_rgba(18,15,12,0.16)] md:block"
            >
              <div className="mx-auto grid max-w-[1320px] grid-cols-12 gap-8 px-8 py-9 lg:px-12 lg:py-11">
                {/* 3 Editorial Link Columns */}
                {activeMenu.columns.map((column, colIdx) => (
                  <div
                    key={`${activeMenu.id}-${column.heading}`}
                    className={cn(
                      'col-span-2 lg:col-span-2',
                      colIdx < 2 && 'border-r border-[#ECE5DA] pr-4',
                    )}
                  >
                    <p className="font-display text-[15px] font-medium tracking-[0.02em] text-[#7D6C55]">
                      {column.heading}
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {column.links.map((link) => (
                        <li key={link.label}>
                          <button
                            type="button"
                            onClick={() => handleLinkClick(link)}
                            className="text-left text-[13px] font-normal text-[#141414] transition-colors hover:text-[#8A6D3B]"
                          >
                            {link.label}
                          </button>
                        </li>
                      ))}
                    </ul>

                    {column.secondaryHeading && column.secondaryLinks && (
                      <div className="mt-7 border-t border-[#ECE5DA] pt-5">
                        <p className="font-display text-[15px] font-medium tracking-[0.02em] text-[#7D6C55]">
                          {column.secondaryHeading}
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {column.secondaryLinks.map((link) => (
                            <li key={link.label}>
                              <button
                                type="button"
                                onClick={() => handleLinkClick(link)}
                                className="text-left text-[13px] font-normal text-[#141414] transition-colors hover:text-[#8A6D3B]"
                              >
                                {link.label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}

                {/* Right Wide Feature Editorial Photograph + Subtle Caption */}
                <div className="col-span-6 border-l border-[#ECE5DA] pl-8">
                  <button
                    type="button"
                    onClick={() =>
                      handleNavTarget(activeMenu.feature.target, activeMenu.feature.action)
                    }
                    className="group block w-full text-left"
                  >
                    <div className="aspect-[16/9.2] w-full overflow-hidden rounded-lg bg-[#EFECE6] shadow-xs">
                      <img
                        src={activeMenu.feature.image}
                        alt={activeMenu.feature.caption}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-3 text-[13px] font-medium text-[#2A2520] transition-colors group-hover:text-[#8A6D3B]">
                      {activeMenu.feature.caption}
                    </p>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
