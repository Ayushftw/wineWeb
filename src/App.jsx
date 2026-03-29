import { ShopProvider } from './context/ShopProvider'
import { useLenis } from './hooks/useLenis'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { CurtainReveal } from './components/layout/CurtainReveal'
import { CustomCursor } from './components/layout/CustomCursor'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { WinePourLine } from './components/layout/WinePourLine'
import { Nav } from './components/layout/Nav'
import { CartToast } from './components/layout/CartToast'
import { Hero } from './components/sections/Hero'
import { MarqueeStrip } from './components/sections/MarqueeStrip'
import { FeaturedCollection } from './components/sections/FeaturedCollection'
import { CategoryGrid } from './components/sections/CategoryGrid'
import { BestsellersGrid } from './components/sections/BestsellersGrid'
import { TheCellar } from './components/sections/TheCellar'
import { TastingNotes } from './components/sections/TastingNotes'
import { PairingGuide } from './components/sections/PairingGuide'
import { AboutUs } from './components/sections/AboutUs'
import { OurStores } from './components/sections/OurStores'
import { Newsletter } from './components/sections/Newsletter'
import { Footer } from './components/sections/Footer'

function AppInner() {
  useLenis()
  const reduced = usePrefersReducedMotion()

  return (
    <>
      {!reduced && <ScrollProgress />}
      {!reduced && <CustomCursor />}
      <WinePourLine />
      <CurtainReveal>
        <Nav />
        <main>
          <Hero />
          <MarqueeStrip />
          <FeaturedCollection />
          <CategoryGrid />
          <BestsellersGrid />
          <TheCellar />
          <TastingNotes />
          <PairingGuide />
          <AboutUs />
          <OurStores />
          <Newsletter />
          <Footer />
        </main>
        <CartToast />
      </CurtainReveal>
    </>
  )
}

export default function App() {
  return (
    <ShopProvider>
      <AppInner />
    </ShopProvider>
  )
}
