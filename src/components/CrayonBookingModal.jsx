import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, MessageCircle, Dog, Cat } from 'lucide-react'
import { PACKAGES, SIZE_OPTIONS, buildWhatsAppLink } from '../data/crayonData'
import { CrayonPaw } from './CrayonFilters'

export default function CrayonBookingModal({ open, onClose }) {
  const [petName, setPetName] = useState('')
  const [petType, setPetType] = useState('dog')
  const [size, setSize] = useState('small')
  const [pkgId, setPkgId] = useState('full')
  const [date, setDate] = useState('')

  const selectedPkg = PACKAGES.find((p) => p.id === pkgId) || PACKAGES[1]
  const sizeObj = SIZE_OPTIONS[petType].find((s) => s.id === size) || SIZE_OPTIONS[petType][0]
  const price = selectedPkg.prices[petType][size]

  const waLink = buildWhatsAppLink({
    petName: petName.trim() || undefined,
    petType,
    sizeLabel: sizeObj.label,
    packageName: selectedPkg.name,
    totalPrice: price,
    date: date || undefined,
  })

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-[#2E2930]/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Book a visit at PawGlow Pet Spa"
        >
          <motion.div
            initial={{ scale: 0.88, rotate: -3, opacity: 0 }}
            animate={{ scale: 1, rotate: -0.5, opacity: 1 }}
            exit={{ scale: 0.9, rotate: 2, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md wobbly-card bg-[#FFFDF7] p-6 sm:p-7 max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 wobbly-pill bg-[#FFE4E8] text-[#2E2930] flex items-center justify-center cursor-pointer"
              aria-label="Close booking popup"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 wobbly-pill bg-[#FFF5CC] px-3.5 py-1 font-display font-bold text-xs text-[#2E2930] -rotate-2 mb-3">
              <CrayonPaw className="w-4 h-4" fill="#F26D7D" />
              Yay! Spa Day Time!
            </div>

            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#2E2930]">
              Book a Visit!
            </h3>
            <p className="font-hand text-lg text-[#665C69]">
              Pop in your buddy&apos;s details — we&apos;ll reply on WhatsApp!
            </p>

            <div className="mt-5 space-y-3.5">
              <div>
                <label htmlFor="c-pet-name" className="block font-display font-semibold text-sm text-[#2E2930] mb-1">
                  Pet&apos;s Name
                </label>
                <input
                  id="c-pet-name"
                  type="text"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  placeholder="e.g. Cookie, Bruno, Mittens"
                  className="w-full rounded-xl bg-[#FFFDF7] border-[2.5px] border-[#2E2930] px-3.5 py-2.5 font-hand text-lg focus:outline-none focus:bg-[#FFF5CC]/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="block font-display font-semibold text-sm text-[#2E2930] mb-1">
                    Who&apos;s coming?
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      { id: 'dog', label: 'Dog', icon: Dog },
                      { id: 'cat', label: 'Cat', icon: Cat },
                    ].map((t) => {
                      const Icon = t.icon
                      const active = petType === t.id
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setPetType(t.id)}
                          className={`rounded-xl border-2 border-[#2E2930] py-2 font-display font-bold text-xs flex items-center justify-center gap-1 cursor-pointer ${
                            active ? 'bg-[#2E2930] text-[#FFFDF7]' : 'bg-[#DFF2FC] text-[#2E2930]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          {t.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-size" className="block font-display font-semibold text-sm text-[#2E2930] mb-1">
                    Size / Coat
                  </label>
                  <select
                    id="c-size"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full rounded-xl bg-[#FFFDF7] border-[2.5px] border-[#2E2930] px-3 py-2 font-hand text-base"
                  >
                    {SIZE_OPTIONS[petType].map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="c-pkg" className="block font-display font-semibold text-sm text-[#2E2930] mb-1">
                    Sticker Package
                  </label>
                  <select
                    id="c-pkg"
                    value={pkgId}
                    onChange={(e) => setPkgId(e.target.value)}
                    className="w-full rounded-xl bg-[#FFFDF7] border-[2.5px] border-[#2E2930] px-3 py-2 font-hand text-base"
                  >
                    {PACKAGES.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-date" className="block font-display font-semibold text-sm text-[#2E2930] mb-1">
                    Pick a Day
                  </label>
                  <input
                    id="c-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl bg-[#FFFDF7] border-[2.5px] border-[#2E2930] px-3 py-2 font-hand text-base"
                  />
                </div>
              </div>

              <div className="wobbly-card-soft bg-[#FFE4E8] px-4 py-3 flex items-center justify-between">
                <span className="font-doodle font-bold text-base text-[#2E2930]">
                  Estimated Tag:
                </span>
                <span className="font-display font-bold text-2xl text-[#2E2930]">
                  ₹{price.toLocaleString('en-IN')}
                </span>
              </div>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="w-full crayon-btn bg-[#59C9A5] text-[#2E2930] py-3.5 font-display font-bold text-base inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
                Send on WhatsApp!
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

