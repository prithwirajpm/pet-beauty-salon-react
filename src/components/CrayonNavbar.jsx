import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { CrayonPaw, CrayonStar } from './CrayonFilters'

const LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Before & After', href: '#scene-6' },
  { label: 'Contact', href: '#contact' },
]

export default function CrayonNavbar({ onBookClick }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3">
      <nav
        aria-label="Main navigation"
        className="mx-auto max-w-6xl bg-[#FFFDF7]/95 backdrop-blur-sm wobbly-card-soft px-4 sm:px-6 py-2.5 flex items-center justify-between"
      >
        {/* Crayon Paw Logo */}
        <a href="#top" className="flex items-center gap-2.5 group shrink-0">
          <div className="boil-line">
            <CrayonPaw className="w-10 h-10 transition-transform group-hover:rotate-12" fill="#F26D7D" />
          </div>
          <div className="leading-none">
            <span className="font-display font-bold text-xl sm:text-2xl text-[#2E2930] block">
              Paw<span className="text-[#F26D7D]">Glow</span>
            </span>
            <span className="font-doodle font-bold text-xs text-[#665C69] tracking-wide">
              Pet Spa ✦
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-6">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-display font-medium text-base text-[#2E2930] hover:text-[#F26D7D] transition-colors relative py-1 hover:underline decoration-wavy decoration-[#F8C94C] decoration-2 underline-offset-4"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Scribbled CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center gap-2 crayon-btn bg-[#F8C94C] text-[#2E2930] px-5 py-2 font-display font-semibold text-sm sm:text-base cursor-pointer"
          >
            <CrayonStar className="w-4 h-4" fill="#FFFDF7" />
            Book a Visit!
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-10 h-10 wobbly-pill bg-[#FFE4E8] text-[#2E2930] flex items-center justify-center cursor-pointer"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Sticker Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden mx-auto max-w-md mt-2.5 bg-[#FFFDF7] wobbly-card p-4"
          >
            <ul className="flex flex-col gap-1.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-2.5 font-display font-medium text-lg text-[#2E2930] hover:bg-[#FFF5CC] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onBookClick()
              }}
              className="mt-3 w-full crayon-btn bg-[#F26D7D] text-[#FFFDF7] py-3 font-display font-semibold text-base cursor-pointer"
            >
              Book a Visit! ★
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

