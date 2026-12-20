import { useState } from 'react'
import { AboutRibbonSection } from './components/AboutRibbonSection'
import { BestsellersRow } from './components/BestsellersRow'
import { CatalogSection } from './components/CatalogSection'
import { CategoryBento } from './components/CategoryBento'
import { ChatConciergeWidget } from './components/ChatConciergeWidget'
import { EditorialAtelier } from './components/EditorialAtelier'
import { GiftingSection } from './components/GiftingSection'
import { MinimalContact } from './components/MinimalContact'
import { MinimalFooter } from './components/MinimalFooter'
import { MinimalHero } from './components/MinimalHero'
import { MinimalNavbar } from './components/MinimalNavbar'
import { SpotlightVideos } from './components/SpotlightVideos'
import { VideoHero } from './components/VideoHero'
import {
  type BagItem,
  CatalogMenuDrawer,
  ProductModal,
  SearchOverlay,
  SideTrayDrawer,
} from './components/MinimalOverlays'
import type { CategoryId, Product } from './data/jewellery'

function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all')
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [bagItems, setBagItems] = useState<BagItem[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [drawerMode, setDrawerMode] = useState<'wishlist' | 'bag' | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [bookingNotes, setBookingNotes] = useState('')
  const [bookingSubmitted, setBookingSubmitted] = useState(false)

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSelectCategory = (category: CategoryId) => {
    setActiveCategory(category)
    scrollToSection('catalog')
  }

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleAddToBag = (product: Product, size?: string) => {
    setBagItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size,
      )
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...prev, { product, size, quantity: 1 }]
    })
    setDrawerMode('bag')
  }

  const handleRemoveBagItem = (id: string, size?: string) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.product.id === id && item.size === size)),
    )
  }

  const handleBookPiece = (noteText: string) => {
    setBookingNotes(
      noteText.startsWith('I would like')
        ? noteText
        : `I would like to book a private viewing for ${noteText}.`,
    )
    setBookingSubmitted(false)
    scrollToSection('appointment')
  }

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-white text-[#1F1F1F]">
      <MinimalNavbar
        wishlistCount={wishlistIds.length}
        bagCount={bagCount}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectCategory={handleSelectCategory}
      />

      <main className="pt-[112px]">
        <VideoHero />

        <MinimalHero
          onExploreCatalog={() => scrollToSection('catalog')}
          onSelectCategory={handleSelectCategory}
        />

        <AboutRibbonSection />

        <BestsellersRow
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onViewAllCatalog={() => handleSelectCategory('all')}
        />

        <SpotlightVideos onSelectCategory={handleSelectCategory} />

        <GiftingSection
          onSelectCategory={handleSelectCategory}
          onBookGifting={handleBookPiece}
        />

        <CategoryBento onSelectCategory={handleSelectCategory} />

        <EditorialAtelier />

        <CatalogSection
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
        />

        <MinimalContact
          notes={bookingNotes}
          onNotesChange={setBookingNotes}
          submitted={bookingSubmitted}
          onSubmittedChange={setBookingSubmitted}
        />
      </main>

      <MinimalFooter onSelectCategory={handleSelectCategory} />

      <CatalogMenuDrawer
        open={menuOpen}
        bagCount={bagCount}
        wishlistCount={wishlistIds.length}
        onClose={() => setMenuOpen(false)}
        onSelectCategory={handleSelectCategory}
        onOpenBag={() => setDrawerMode('bag')}
        onOpenWishlist={() => setDrawerMode('wishlist')}
        onNavigateSalon={() => scrollToSection('appointment')}
      />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
      />

      <ProductModal
        product={selectedProduct}
        isSaved={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
        onBookPiece={handleBookPiece}
      />

      <SideTrayDrawer
        mode={drawerMode}
        wishlistIds={wishlistIds}
        bagItems={bagItems}
        onClose={() => setDrawerMode(null)}
        onRemoveWishlist={handleToggleWishlist}
        onRemoveBagItem={handleRemoveBagItem}
        onSelectProduct={setSelectedProduct}
        onCheckoutInquiry={handleBookPiece}
      />

      <ChatConciergeWidget />
    </div>
  )
}

export default App
