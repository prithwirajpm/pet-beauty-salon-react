import { MapPin, Clock, Phone, Instagram, MessageCircle } from 'lucide-react'
import { SALON_INFO, buildWhatsAppLink } from '../data/crayonData'
import { CrayonPaw, CrayonStar, SmilingWavePaw } from './CrayonFilters'

export default function CrayonFooter() {
  const quickWa = buildWhatsAppLink({
    petType: 'dog',
    sizeLabel: 'Small',
    packageName: 'Full Haircut & Spa',
  })

  return (
    <footer id="contact" className="relative pt-14 pb-12 px-4 sm:px-6 lg:px-8 scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Hand-Drawn Map / Address Doodle Card */}
          <div className="lg:col-span-6 wobbly-card bg-[#DFF2FC] crayon-scribble-bg p-6 sm:p-8 flex flex-col justify-between -rotate-[0.6deg]">
            <div>
              <span className="wobbly-pill bg-[#FFFDF7] px-3.5 py-1 font-display font-bold text-xs text-[#2E2930] inline-flex items-center gap-1.5 mb-4">
                <MapPin className="w-3.5 h-3.5 text-[#F26D7D]" />
                Find Our Cute Salon!
              </span>

              {/* Cute Inline Hand-Drawn Map Doodle */}
              <div className="w-full rounded-[14px] bg-[#FFFDF7] border-2 border-dashed border-[#2E2930]/40 p-3 mb-4">
                <svg viewBox="0 0 360 120" className="w-full h-auto boil-line" role="img" aria-label="Hand-drawn cartoon map showing PawGlow Pet Spa next to the yellow bakery and duck pond">
                  <rect width="360" height="120" fill="#FFFDF7" />
                  {/* Dotted crayon road */}
                  <path d="M10 82c80-30 140 28 220-16s80-20 120-6" stroke="#5BB5E8" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.45" />
                  <path d="M10 82c80-30 140 28 220-16s80-20 120-6" stroke="#2E2930" strokeWidth="2.5" strokeDasharray="8 8" fill="none" />
                  {/* Duck Pond */}
                  <ellipse cx="292" cy="74" rx="34" ry="20" fill="#59C9A5" opacity="0.55" stroke="#2E2930" strokeWidth="2.4" />
                  <text x="292" y="78" textAnchor="middle" fill="#2E2930" fontFamily="Gaegu" fontWeight="700" fontSize="13">pond</text>
                  {/* Bakery */}
                  <rect x="42" y="34" width="44" height="30" rx="6" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.5" />
                  <text x="64" y="53" textAnchor="middle" fill="#2E2930" fontFamily="Gaegu" fontWeight="700" fontSize="11">bakery</text>
                  {/* PawGlow Pin */}
                  <g transform="translate(182 40)">
                    <circle cx="0" cy="0" r="18" fill="#F26D7D" stroke="#2E2930" strokeWidth="2.8" />
                    <circle cx="-5" cy="-4" r="3" fill="#FFFDF7" />
                    <circle cx="5" cy="-4" r="3" fill="#FFFDF7" />
                    <circle cx="0" cy="4" r="5" fill="#FFFDF7" />
                    <path d="M-8 16L0 30L8 16Z" fill="#F26D7D" stroke="#2E2930" strokeWidth="2.5" />
                  </g>
                  <text x="182" y="16" textAnchor="middle" fill="#2E2930" fontFamily="Fredoka" fontWeight="700" fontSize="13">
                    We&apos;re HERE! ★
                  </text>
                </svg>
              </div>

              <p className="font-display font-bold text-lg text-[#2E2930]">{SALON_INFO.address}</p>
              <p className="font-doodle font-bold text-base text-[#665C69] mt-1">
                {SALON_INFO.landmark}
              </p>
            </div>
          </div>

          {/* Hours, Contact & Smiling Wave Goodbye */}
          <div className="lg:col-span-6 wobbly-card bg-[#FFE4E8] crayon-scribble-bg p-6 sm:p-8 flex flex-col justify-between rotate-[0.6deg]">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-full bg-[#FFFDF7] border-2 border-[#2E2930] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#F8C94C]" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="font-display font-bold text-lg text-[#2E2930]">{SALON_INFO.hours}</p>
                  <p className="font-doodle font-bold text-base text-[#665C69]">{SALON_INFO.closedNote}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#FFFDF7] border-2 border-[#2E2930] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#59C9A5]" strokeWidth={2.5} />
                </span>
                <a
                  href={`tel:${SALON_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="font-display font-bold text-lg text-[#2E2930] hover:text-[#F26D7D] transition-colors"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={quickWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="crayon-btn bg-[#59C9A5] text-[#2E2930] px-5 py-2.5 font-display font-bold text-sm inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={2.5} />
                  WhatsApp Us!
                </a>
                <a
                  href={SALON_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="crayon-btn bg-[#FFFDF7] text-[#2E2930] px-5 py-2.5 font-display font-bold text-sm inline-flex items-center gap-2"
                >
                  <Instagram className="w-4 h-4 text-[#F26D7D]" strokeWidth={2.5} />
                  @pawglowpetspa
                </a>
              </div>
            </div>

            {/* Smiling Crayon Paw-Wave Goodbye */}
            <div className="mt-6 pt-5 border-t-2 border-dashed border-[#2E2930]/25 flex items-center justify-between gap-4">
              <div>
                <p className="font-display font-bold text-xl text-[#2E2930]">
                  Bye-bye, see you soon!
                </p>
                <p className="font-doodle font-bold text-base text-[#665C69]">
                  Drawn with extra wags &amp; sparkles ✦
                </p>
              </div>
              <SmilingWavePaw className="w-20 h-20 shrink-0" />
            </div>
          </div>
        </div>

        <div className="mt-8 text-center font-doodle font-bold text-base text-[#665C69] flex flex-wrap items-center justify-center gap-2">
          <CrayonPaw className="w-5 h-5" fill="#F26D7D" />
          <span>© {new Date().getFullYear()} {SALON_INFO.name}</span>
          <CrayonStar className="w-4 h-4" fill="#F8C94C" />
          <span>All rights reserved!</span>
        </div>
      </div>
    </footer>
  )
}

