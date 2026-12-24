import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Dog, Cat, Check, MessageCircle, Plus } from 'lucide-react'
import { PACKAGES, SIZE_OPTIONS, ADD_ONS, buildWhatsAppLink } from '../data/crayonData'
import { CrayonStar, ScribbleUnderline } from './CrayonFilters'

export default function StickerPackages() {
  const [petType, setPetType] = useState('dog')
  const [size, setSize] = useState('small')
  const [selectedPkgId, setSelectedPkgId] = useState('full')
  const [addOns, setAddOns] = useState([])

  const sizes = SIZE_OPTIONS[petType]
  const sizeObj = sizes.find((s) => s.id === size) || sizes[0]
  const selectedPkg = PACKAGES.find((p) => p.id === selectedPkgId) || PACKAGES[1]

  const toggleAddOn = (id) => {
    setAddOns((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const addOnTotal = addOns.reduce((sum, id) => {
    const found = ADD_ONS.find((a) => a.id === id)
    return sum + (found ? found.price : 0)
  }, 0)

  const totalPrice = selectedPkg.prices[petType][size] + addOnTotal
  const addOnLabels = addOns
    .map((id) => ADD_ONS.find((a) => a.id === id)?.label)
    .filter(Boolean)

  const waUrl = buildWhatsAppLink({
    petType,
    sizeLabel: sizeObj.label,
    packageName: selectedPkg.name,
    addOnLabels,
    totalPrice,
  })

  return (
    <section
      id="packages"
      className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 wobbly-pill bg-[#FFF5CC] px-4 py-1.5 font-doodle font-bold text-base sm:text-lg text-[#2E2930] rotate-2">
            <CrayonStar className="w-4 h-4" fill="#F26D7D" />
            Grooming Sticker Menu · ₹ INR
          </span>
          <h2 className="mt-5 font-display font-bold text-3xl sm:text-5xl text-[#2E2930]">
            Pick Your{' '}
            <span className="relative inline-block text-[#59C9A5]">
              Sparkle
              <ScribbleUnderline color="#F8C94C" className="w-full h-3.5 absolute -bottom-1.5 left-0" />
            </span>{' '}
            Sticker!
          </h2>
          <p className="mt-4 font-hand text-xl sm:text-2xl text-[#665C69]">
            Choose Dog or Cat + coat size to peek at the exact crayon price tag!
          </p>
        </div>

        {/* Selector Bar */}
        <div className="mt-10 wobbly-card bg-[#FFFDF7] p-5 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
          {/* Dog / Cat */}
          <div className="flex items-center gap-2">
            {[
              { id: 'dog', label: 'Dog', icon: Dog, bg: '#DFF2FC' },
              { id: 'cat', label: 'Cat', icon: Cat, bg: '#EFE7FD' },
            ].map((t) => {
              const Icon = t.icon
              const active = petType === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPetType(t.id)}
                  className={`wobbly-pill px-5 py-2 font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer transition-transform ${
                    active ? 'text-[#FFFDF7] -translate-y-0.5' : 'text-[#2E2930]'
                  }`}
                  style={{ backgroundColor: active ? '#2E2930' : t.bg }}
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                </button>
              )
            })}
          </div>

          {/* Size */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {sizes.map((s) => {
              const active = size === s.id
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSize(s.id)}
                  className={`wobbly-pill px-4 py-1.5 text-center cursor-pointer transition-colors ${
                    active ? 'bg-[#F26D7D] text-[#FFFDF7]' : 'bg-[#FFF5CC]/60 text-[#2E2930] hover:bg-[#FFF5CC]'
                  }`}
                >
                  <span className="font-display font-bold text-sm block leading-tight">{s.label}</span>
                  <span className="font-doodle font-bold text-[11px] opacity-85 block leading-none">{s.sub}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Tilted Sticker Package Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg) => {
            const price = pkg.prices[petType][size]
            const active = selectedPkgId === pkg.id

            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedPkgId(pkg.id)}
                className={`relative wobbly-card crayon-scribble-bg sticker-card p-7 flex flex-col cursor-pointer ${
                  active ? 'ring-4 ring-[#F8C94C]' : ''
                }`}
                style={{
                  backgroundColor: pkg.bg,
                  transform: `rotate(${pkg.tilt})`,
                }}
              >
                {/* Floating Sticker Tag */}
                <span
                  className="absolute -top-4 right-5 wobbly-pill px-3.5 py-1 font-display font-bold text-xs text-[#2E2930] rotate-3"
                  style={{ backgroundColor: pkg.popular ? '#F8C94C' : '#FFFDF7' }}
                >
                  {pkg.stickerTag}
                </span>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#2E2930]">
                  {pkg.name}
                </h3>
                <p className="font-hand text-lg text-[#2E2930]/80 mt-1">{pkg.note}</p>
                <p className="font-doodle font-bold text-sm text-[#665C69] mt-0.5">
                  ⏱ {pkg.duration}
                </p>

                {/* Price */}
                <div className="mt-5 pb-4 border-b-2 border-dashed border-[#2E2930]/35 flex items-baseline gap-1">
                  <span className="font-display font-bold text-2xl text-[#2E2930]">₹</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`${pkg.id}-${petType}-${size}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      className="font-display font-bold text-5xl text-[#2E2930]"
                    >
                      {price.toLocaleString('en-IN')}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Features */}
                <ul className="mt-5 space-y-2.5 flex-1">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 font-hand text-lg text-[#2E2930] leading-snug">
                      <span className="mt-1 w-5 h-5 rounded-full bg-[#FFFDF7] border-2 border-[#2E2930] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[#2E2930]" strokeWidth={3.2} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedPkgId(pkg.id)
                  }}
                  className={`mt-6 w-full crayon-btn py-3 font-display font-bold text-base cursor-pointer ${
                    active ? 'bg-[#2E2930] text-[#FFFDF7]' : 'bg-[#FFFDF7] text-[#2E2930]'
                  }`}
                >
                  {active ? 'Picked This Sticker! ✓' : 'Pick This Sticker!'}
                </button>
              </div>
            )
          })}
        </div>

        {/* Add-Ons & Direct WhatsApp Booking Strip */}
        <div className="mt-12 wobbly-card bg-[#FFFDF7] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex-1">
            <p className="font-display font-bold text-base text-[#2E2930] mb-3">
              Add Extra Fun Doodles? ✦
            </p>
            <div className="flex flex-wrap gap-2.5">
              {ADD_ONS.map((addon) => {
                const active = addOns.includes(addon.id)
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddOn(addon.id)}
                    className={`wobbly-pill px-4 py-1.5 font-hand text-base sm:text-lg inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      active ? 'bg-[#59C9A5] text-[#2E2930]' : 'bg-[#EFE7FD]/60 text-[#2E2930] hover:bg-[#EFE7FD]'
                    }`}
                  >
                    {active ? <Check className="w-4 h-4" strokeWidth={3} /> : <Plus className="w-4 h-4" />}
                    {addon.label} (+₹{addon.price})
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:border-l-2 lg:border-dashed lg:border-[#2E2930]/30 lg:pl-6 shrink-0">
            <div>
              <p className="font-doodle font-bold text-sm text-[#665C69]">
                {petType === 'cat' ? 'Cat' : 'Dog'} · {sizeObj.label} · {selectedPkg.name}
              </p>
              <p className="font-display font-bold text-3xl text-[#2E2930]">
                ₹{totalPrice.toLocaleString('en-IN')}
              </p>
            </div>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 crayon-btn bg-[#59C9A5] text-[#2E2930] px-6 py-3.5 font-display font-bold text-base"
            >
              <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
              Book on WhatsApp!
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

