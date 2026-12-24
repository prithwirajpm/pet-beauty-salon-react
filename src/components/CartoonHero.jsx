import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { HeroCartoonSvg } from './CartoonScenesSvg'
import { CrayonHeart, CrayonPaw, CrayonStar, ScribbleUnderline } from './CrayonFilters'

export default function CartoonHero({ onBookClick }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8"
    >
      {/* Floating hand-drawn crayon bubbles & stars */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span
          className="crayon-bubble absolute w-12 h-12 left-[5%] top-[18%] animate-crayon-bubble"
          style={{ '--dur': '7s', '--delay': '0s' }}
        />
        <span
          className="crayon-bubble absolute w-8 h-8 left-[14%] top-[68%] animate-crayon-bubble"
          style={{ '--dur': '5.8s', '--delay': '1.2s' }}
        />
        <span
          className="crayon-bubble absolute w-14 h-14 right-[6%] top-[24%] animate-crayon-bubble"
          style={{ '--dur': '8s', '--delay': '0.5s' }}
        />
        <span
          className="crayon-bubble absolute w-9 h-9 right-[18%] top-[74%] animate-crayon-bubble"
          style={{ '--dur': '6.5s', '--delay': '2s' }}
        />

        <motion.div
          className="absolute top-12 left-[42%] hidden sm:block boil-line"
          animate={{ rotate: [0, 12, -10, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <CrayonStar className="w-8 h-8" fill="#F8C94C" />
        </motion.div>

        <motion.div
          className="absolute bottom-14 left-[28%] hidden md:block"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.6, repeat: Infinity }}
        >
          <CrayonHeart className="w-7 h-7 -rotate-12" fill="#F26D7D" />
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Playful Headline */}
        <div className="lg:col-span-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, rotate: -4, y: 12 }}
            animate={{ opacity: 1, rotate: -2, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 wobbly-pill bg-[#DFF2FC] px-4 py-1.5 font-doodle font-bold text-base sm:text-lg text-[#2E2930] mb-5"
          >
            <CrayonPaw className="w-5 h-5" fill="#F26D7D" />
            Welcome to PawGlow Pet Spa!
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-[4.4rem] leading-[1.04] text-[#2E2930] tracking-tight"
          >
            <span className="text-[#5BB5E8]">Scruffy</span> In,{' '}
            <span className="relative inline-block text-[#F26D7D]">
              Sparkly
              <ScribbleUnderline
                color="#F8C94C"
                className="w-full h-4 absolute -bottom-2 left-0"
              />
            </span>{' '}
            Out!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-7 font-hand text-xl sm:text-2xl text-[#665C69] leading-snug max-w-lg mx-auto lg:mx-0"
          >
            Come flip inside our crayon sketchbook! Follow one fuzzy pup&apos;s giggly
            6-scene bath, haircut, pawdicure &amp; bow-tie makeover adventure!
          </motion.p>

          {/* Scribbled Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a
              href="#story"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 crayon-btn bg-[#59C9A5] text-[#2E2930] px-7 py-3.5 font-display font-bold text-lg"
            >
              Follow the Cartoon
              <ArrowDown className="w-5 h-5 animate-bounce" strokeWidth={2.8} />
            </a>

            <button
              type="button"
              onClick={onBookClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 crayon-btn bg-[#FFE4E8] text-[#2E2930] px-7 py-3.5 font-display font-bold text-lg cursor-pointer"
            >
              <CrayonHeart className="w-5 h-5" fill="#F26D7D" />
              Book a Visit!
            </button>
          </motion.div>

          {/* Handwritten margin note */}
          <p className="mt-6 font-doodle font-bold text-lg text-[#A682E8] rotate-[-1deg]">
            * 100% giggle-approved for dogs &amp; cats! ✎
          </p>
        </div>

        {/* Right Hero Cartoon Illustration Frame */}
        <div className="lg:col-span-6 relative flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
            transition={{ type: 'spring', stiffness: 180, damping: 16 }}
            className="relative w-full max-w-[540px]"
          >
            {/* Masking tape strips holding drawing to sketchbook */}
            <span
              className="masking-tape absolute -top-4 left-10 w-20 h-6 -rotate-6 z-20 rounded-[2px]"
              aria-hidden="true"
            />
            <span
              className="masking-tape absolute -top-3 right-12 w-20 h-6 rotate-6 z-20 rounded-[2px]"
              aria-hidden="true"
            />

            {/* Thick wobbly cartoon drawing frame */}
            <div className="relative bg-[#FFFDF7] p-3 sm:p-4 wobbly-frame">
              <div className="overflow-hidden rounded-[14px] border-2 border-dashed border-[#2E2930]/35 aspect-[4/3] bg-[#FFFDF7]">
                <HeroCartoonSvg />
              </div>

              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="font-doodle font-bold text-lg sm:text-xl text-[#2E2930]">
                  PawGlow&apos;s happiest customer! ♥
                </span>
                <span className="wobbly-pill bg-[#F8C94C] px-3 py-0.5 font-display font-bold text-xs text-[#2E2930] -rotate-3">
                  Woof! ★
                </span>
              </div>
            </div>

            {/* Sticker Star Pop-out */}
            <motion.div
              className="absolute -bottom-5 -left-4 sm:-left-7 boil-line"
              animate={{ rotate: [-6, 6, -6] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="wobbly-pill bg-[#F26D7D] text-[#FFFDF7] px-4 py-2 font-display font-bold text-sm sm:text-base -rotate-6">
                4.9★ Happy Paws!
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
