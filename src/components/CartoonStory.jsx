import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Clock } from 'lucide-react'
import { CARTOON_SCENES, SERVICES_STICKERS } from '../data/crayonData'
import {
  Scene1ArrivalSvg,
  Scene2CheckInSvg,
  Scene3BubbleBathSvg,
  Scene4HaircutSvg,
  Scene5MakeupBowSvg,
} from './CartoonScenesSvg'
import CrayonBeforeAfter from './CrayonBeforeAfter'
import { CrayonPaw, CrayonStar, RubberDuckDoodle, CrayonBow, ScribbleUnderline } from './CrayonFilters'

const SCENE_SVGS = {
  'scene-1': Scene1ArrivalSvg,
  'scene-2': Scene2CheckInSvg,
  'scene-3': Scene3BubbleBathSvg,
  'scene-4': Scene4HaircutSvg,
  'scene-5': Scene5MakeupBowSvg,
}

export default function CartoonStory({ onBookClick }) {
  const storyRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start center', 'end center'],
  })

  // Animate the dashed crayon paw-print trail down the story!
  const trailLength = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <>
      {/* 6-Scene Animated Cartoon Journey */}
      <section id="story" ref={storyRef} className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="mx-auto max-w-6xl">
          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
            <span className="inline-flex items-center gap-2 wobbly-pill bg-[#EFE7FD] px-4 py-1.5 font-doodle font-bold text-base sm:text-lg text-[#2E2930] -rotate-2">
              <CrayonPaw className="w-4 h-4" fill="#A682E8" />
              The 6-Scene Cartoon Adventure!
            </span>
            <h2 className="mt-5 font-display font-bold text-3xl sm:text-5xl text-[#2E2930] leading-tight">
              Follow the Dotted{' '}
              <span className="relative inline-block text-[#F26D7D]">
                Paw Trail
                <ScribbleUnderline color="#5BB5E8" className="w-full h-3.5 absolute -bottom-1.5 left-0" />
              </span>
            </h2>
            <p className="mt-4 font-hand text-xl sm:text-2xl text-[#665C69]">
              Scroll down to watch our fuzzy friend go from messy-scruffy to bow-tie sparkly!
            </p>
          </div>

          {/* Story Wrapper with Winding Dotted Paw Trail on Desktop */}
          <div className="relative">
            {/* Winding vertical dashed trail line behind scenes */}
            <svg
              className="pointer-events-none hidden lg:block absolute inset-y-8 left-1/2 -translate-x-1/2 w-28 h-[calc(100%-4rem)] z-0"
              viewBox="0 0 100 1000"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                d="M50 0 C95 140, 5 260, 50 400 C95 540, 5 660, 50 800 C85 900, 30 960, 50 1000"
                fill="none"
                stroke="#F26D7D"
                strokeWidth="5"
                strokeDasharray="12 14"
                strokeLinecap="round"
                style={{ pathLength: trailLength }}
              />
            </svg>

            <div className="relative z-10 space-y-16 sm:space-y-24">
              {CARTOON_SCENES.map((scene, idx) => {
                const isFlip = idx % 2 === 1
                const SceneSvg = SCENE_SVGS[scene.id]
                const isReveal = scene.id === 'scene-6'

                return (
                  <article
                    key={scene.id}
                    id={scene.id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-24"
                  >
                    {/* Illustration Frame Column */}
                    <motion.div
                      initial={{ opacity: 0, y: 28, rotate: isFlip ? 2 : -2 }}
                      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                      className={`${isReveal ? 'lg:col-span-7' : 'lg:col-span-6'} ${
                        isFlip ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div
                        className="relative bg-[#FFFDF7] p-3 sm:p-4 wobbly-frame"
                        style={{ transform: `rotate(${scene.tilt})` }}
                      >
                        {/* Tape strips */}
                        <span
                          className="masking-tape absolute -top-3.5 left-8 w-16 h-5 -rotate-6 rounded-[2px] z-20"
                          aria-hidden="true"
                        />
                        <span
                          className="masking-tape absolute -top-3.5 right-8 w-16 h-5 rotate-6 rounded-[2px] z-20"
                          aria-hidden="true"
                        />

                        {isReveal ? (
                          <CrayonBeforeAfter />
                        ) : (
                          <div className="overflow-hidden rounded-[14px] border-2 border-dashed border-[#2E2930]/30 aspect-[4/3] bg-[#FFFDF7]">
                            <SceneSvg />
                          </div>
                        )}

                        {/* Playful corner doodle badge */}
                        {scene.id === 'scene-3' && (
                          <div className="absolute -bottom-5 -right-3 animate-wiggle hidden sm:block">
                            <RubberDuckDoodle className="w-14 h-12 drop-shadow-sm" />
                          </div>
                        )}
                        {scene.id === 'scene-5' && (
                          <div className="absolute -top-6 -right-3 rotate-12 hidden sm:block">
                            <CrayonBow className="w-16 h-10" color="#F26D7D" />
                          </div>
                        )}

                        <p className="mt-2 font-doodle font-bold text-center text-lg sm:text-xl text-[#665C69]">
                          “{scene.doodleNote}”
                        </p>
                      </div>
                    </motion.div>

                    {/* Story Bubble / Note Card Column */}
                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5, delay: 0.08 }}
                      className={`${isReveal ? 'lg:col-span-5' : 'lg:col-span-6'} ${
                        isFlip ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div
                        className="relative wobbly-card p-6 sm:p-8 crayon-scribble-bg sticker-card"
                        style={{ backgroundColor: scene.bgColor }}
                      >
                        {/* Top badge row */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <span
                            className="wobbly-pill px-4 py-1 font-display font-bold text-sm text-[#2E2930] -rotate-2"
                            style={{ backgroundColor: '#FFFDF7' }}
                          >
                            {scene.badge} · #{scene.num}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-doodle font-bold text-base text-[#2E2930]">
                            <Clock className="w-4 h-4" />
                            {scene.duration}
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#2E2930] leading-tight">
                          {scene.title}
                        </h3>

                        <p className="mt-3 font-hand text-lg sm:text-xl text-[#2E2930]/90 leading-snug">
                          {scene.text}
                        </p>

                        {/* Sticker Pills */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {scene.stickers.map((s) => (
                            <span
                              key={s}
                              className="wobbly-pill bg-[#FFFDF7] px-3.5 py-1 font-display font-semibold text-xs sm:text-sm text-[#2E2930] inline-flex items-center gap-1.5"
                            >
                              <CrayonStar className="w-3.5 h-3.5" fill={scene.accent} />
                              {s}
                            </span>
                          ))}
                        </div>

                        {isReveal && (
                          <button
                            type="button"
                            onClick={onBookClick}
                            className="mt-6 w-full crayon-btn bg-[#F8C94C] text-[#2E2930] py-3 font-display font-bold text-base sm:text-lg cursor-pointer"
                          >
                            Give My Pet This Glow-Up! ★
                          </button>
                        )}
                      </div>
                    </motion.div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Playful Services Sticker Board */}
      <section id="services" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#2E2930]">
              Our Happy Paw Services ✎
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES_STICKERS.map((srv, idx) => (
              <motion.div
                key={srv.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="wobbly-card crayon-scribble-bg sticker-card p-6 text-center"
                style={{ backgroundColor: srv.color, transform: `rotate(${srv.tilt})` }}
              >
                <div className="w-12 h-12 mx-auto rounded-full bg-[#FFFDF7] border-[2.5px] border-[#2E2930] flex items-center justify-center mb-3 shadow-[2px_2px_0_#2E2930]">
                  <CrayonPaw className="w-7 h-7" fill={srv.accent} />
                </div>
                <h3 className="font-display font-bold text-xl text-[#2E2930]">{srv.title}</h3>
                <p className="mt-2 font-hand text-lg text-[#2E2930]/85 leading-snug">{srv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

