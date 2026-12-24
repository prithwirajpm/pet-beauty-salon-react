import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { CrayonSvgFilters } from './components/CrayonFilters'
import CrayonNavbar from './components/CrayonNavbar'
import CartoonHero from './components/CartoonHero'
import CartoonStory from './components/CartoonStory'
import StickerPackages from './components/StickerPackages'
import CrayonFooter from './components/CrayonFooter'
import CrayonBookingModal from './components/CrayonBookingModal'

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative">
        <CrayonSvgFilters />
        <CrayonNavbar onBookClick={() => setBookingOpen(true)} />

        <main>
          <CartoonHero onBookClick={() => setBookingOpen(true)} />
          <CartoonStory onBookClick={() => setBookingOpen(true)} />
          <StickerPackages />
        </main>

        <CrayonFooter />
        <CrayonBookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      </div>
    </MotionConfig>
  )
}
