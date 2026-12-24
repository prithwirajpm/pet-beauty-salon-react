import { useCallback, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'
import { Scene6BeforeSvg, Scene6AfterSvg } from './CartoonScenesSvg'
import { CrayonHeart, CrayonStar } from './CrayonFilters'

export default function CrayonBeforeAfter() {
  const frameRef = useRef(null)
  const [pos, setPos] = useState(50)
  const [dragging, setDragging] = useState(false)
  const [counts, setCounts] = useState({ hearts: 86, stars: 64 })
  const [bursts, setBursts] = useState([])

  const updatePos = useCallback((clientX) => {
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.max(4, Math.min(96, pct)))
  }, [])

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId)
    setDragging(true)
    updatePos(e.clientX)
  }

  const onPointerMove = (e) => {
    if (!dragging) return
    updatePos(e.clientX)
  }

  const onPointerUp = () => setDragging(false)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(4, p - 5))
    if (e.key === 'ArrowRight') setPos((p) => Math.min(96, p + 5))
  }

  const pop = (type) => {
    setCounts((prev) => ({ ...prev, [type]: prev[type] + 1 }))
    const batch = Date.now() + Math.random()
    const list = Array.from({ length: 5 }, (_, i) => ({
      id: `${batch}-${i}`,
      type,
      x: (i - 2) * 24 + (Math.random() * 10 - 5),
      y: -(50 + Math.random() * 36),
      rot: Math.random() * 34 - 17,
    }))
    setBursts((prev) => [...prev, ...list])
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !b.id.startsWith(`${batch}-`)))
    }, 900)
  }

  return (
    <div className="w-full">
      <div
        ref={frameRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border-[3px] border-[#2E2930] bg-[#FFFDF7] select-none touch-none cursor-ew-resize"
      >
        {/* Base Layer: AFTER (Sparkly!) */}
        <div className="absolute inset-0 pointer-events-none">
          <Scene6AfterSvg />
        </div>

        {/* Clipped Layer: BEFORE (Scruffy!) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Scene6BeforeSvg />
        </div>

        {/* Scribbled Sticker Tags */}
        <span
          className={`pointer-events-none absolute top-3 left-3 wobbly-pill bg-[#EAE4E8] px-3 py-1 font-display font-bold text-xs text-[#2E2930] -rotate-3 transition-opacity ${
            pos < 18 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Before!
        </span>
        <span
          className={`pointer-events-none absolute top-3 right-3 wobbly-pill bg-[#F8C94C] px-3 py-1 font-display font-bold text-xs text-[#2E2930] rotate-3 transition-opacity ${
            pos > 82 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          After! ★
        </span>

        {/* Divider & Chunky Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[4px] bg-[#2E2930]"
          style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}
        >
          <button
            type="button"
            role="slider"
            aria-label="Drag to compare before and after cartoon puppy"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(pos)}
            onKeyDown={onKeyDown}
            className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#F8C94C] border-[3px] border-[#2E2930] shadow-[3px_3px_0_#2E2930] flex items-center justify-center text-[#2E2930] hover:scale-110 active:scale-95 transition-transform cursor-ew-resize"
          >
            <MoveHorizontal className="w-5 h-5" strokeWidth={2.8} />
          </button>
        </div>

        {/* Heart & Star Bursts */}
        <div className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2">
          <AnimatePresence>
            {bursts.map((b) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }}
                animate={{ opacity: 0, x: b.x, y: b.y, scale: 1.25, rotate: b.rot }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85 }}
                className="absolute"
              >
                {b.type === 'hearts' ? (
                  <CrayonHeart className="w-6 h-6" fill="#F26D7D" />
                ) : (
                  <CrayonStar className="w-6 h-6" fill="#F8C94C" />
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Controls row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1.5">
          {[
            { label: 'Scruffy', v: 90 },
            { label: '50/50', v: 50 },
            { label: 'Sparkly!', v: 8 },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setPos(opt.v)}
              className={`wobbly-pill px-3 py-1 font-display font-bold text-xs cursor-pointer transition-colors ${
                Math.abs(pos - opt.v) < 12
                  ? 'bg-[#2E2930] text-[#FFFDF7]'
                  : 'bg-[#FFFDF7] text-[#2E2930] hover:bg-[#FFF5CC]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => pop('hearts')}
            className="wobbly-pill bg-[#FFE4E8] hover:bg-[#fbd1d7] px-3.5 py-1 inline-flex items-center gap-1.5 font-display font-bold text-xs text-[#2E2930] active:scale-95 cursor-pointer"
          >
            <CrayonHeart className="w-4 h-4" fill="#F26D7D" />
            {counts.hearts}
          </button>
          <button
            type="button"
            onClick={() => pop('stars')}
            className="wobbly-pill bg-[#FFF5CC] hover:bg-[#fdeb9c] px-3.5 py-1 inline-flex items-center gap-1.5 font-display font-bold text-xs text-[#2E2930] active:scale-95 cursor-pointer"
          >
            <CrayonStar className="w-4 h-4" fill="#F8C94C" />
            {counts.stars}
          </button>
        </div>
      </div>
    </div>
  )
}

