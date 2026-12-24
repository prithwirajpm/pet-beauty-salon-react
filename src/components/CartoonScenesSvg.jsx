import { motion } from 'framer-motion'

/** Shared subtle pastel crayon background scribbles inside a 4:3 viewBox="0 0 480 360" canvas */
function SketchBackdrop({ tint = '#FFF5CC', dotColor = '#5BB5E8' }) {
  return (
    <g>
      <rect width="480" height="360" fill="#FFFDF7" />
      {/* Soft diagonal crayon shading patch */}
      <ellipse cx="240" cy="190" rx="205" ry="135" fill={tint} opacity="0.65" />
      <path
        d="M65 110c40-28 98 18 145-6s110-12 195 14"
        stroke={dotColor}
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.16"
      />
      <path
        d="M52 268c60-20 120 22 190-8s120 18 188-10"
        stroke={tint}
        strokeWidth="22"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Faint floor scribble line */}
      <path
        d="M44 306c80-5 290-6 392 2"
        stroke="#2E2930"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="10 8"
        opacity="0.28"
      />
    </g>
  )
}

/** Cute reusable cartoon puppy character — scruffy or freshly groomed! */
function CartoonPup({
  x = 240,
  y = 215,
  scale = 1,
  scruffy = false,
  bow = false,
  bowColor = '#F26D7D',
  blush = true,
  tongue = true,
  wagging = true,
  sudsCrown = false,
}) {
  const fur = scruffy ? '#DFB68A' : '#F4C998'
  const ear = scruffy ? '#C8986A' : '#E2AB72'

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Animated Wagging Tail */}
      <motion.g
        style={{ transformOrigin: '38px 34px' }}
        animate={wagging ? { rotate: [-14, 18, -14] } : undefined}
        transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M36 36c20-4 34-26 24-38-6-7-16-2-15 8 1 9-4 15-13 18"
          fill={fur}
          stroke="#2E2930"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {scruffy && (
          <path d="M58 6l7-4M62 15l8-1" stroke="#2E2930" strokeWidth="2.4" strokeLinecap="round" />
        )}
      </motion.g>

      {/* Body */}
      <ellipse cx="0" cy="40" rx="44" ry="38" fill={fur} stroke="#2E2930" strokeWidth="3.4" />
      {/* Cozy cream tummy patch */}
      <ellipse cx="0" cy="46" rx="26" ry="24" fill="#FFFDF7" opacity="0.85" />

      {/* Front paws */}
      <ellipse cx="-20" cy="72" rx="14" ry="11" fill={fur} stroke="#2E2930" strokeWidth="3.2" />
      <ellipse cx="20" cy="72" rx="14" ry="11" fill={fur} stroke="#2E2930" strokeWidth="3.2" />
      <path d="M-24 72v5M-16 73v5M16 73v5M24 72v5" stroke="#2E2930" strokeWidth="2.2" strokeLinecap="round" />

      {/* Floppy Ears */}
      <path
        d={
          scruffy
            ? 'M-36-18c-22-4-34 22-24 44 6 12 20 8 24-6 3-10 4-24 0-38Z'
            : 'M-34-18c-22 2-32 24-22 44 6 11 20 9 25-5 4-10 4-25-3-39Z'
        }
        fill={ear}
        stroke="#2E2930"
        strokeWidth="3.3"
        strokeLinejoin="round"
      />
      <path
        d={
          scruffy
            ? 'M36-18c22-4 34 22 24 44-6 12-20 8-24-6-3-10-4-24 0-38Z'
            : 'M34-18c22 2 32 24 22 44-6 11-20 9-25-5-4-10-4-25 3-39Z'
        }
        fill={ear}
        stroke="#2E2930"
        strokeWidth="3.3"
        strokeLinejoin="round"
      />

      {/* Fluffy Head */}
      <path
        d={
          scruffy
            ? 'M-42-12c-8-22 4-46 22-44 8-14 32-14 40 0 18-2 30 22 22 44 8 18-6 40-26 38-8 6-24 6-32 0-20 2-34-20-26-38Z'
            : 'M-44-10c-4-24 12-44 44-44s48 20 44 44c4 22-14 38-44 38s-48-16-44-38Z'
        }
        fill={fur}
        stroke="#2E2930"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />

      {/* Extra scruffy hair tufts over forehead */}
      {scruffy && (
        <g stroke="#2E2930" strokeWidth="2.8" strokeLinecap="round" fill="none">
          <path d="M-24-40l-4-10M-8-46l2-11M10-46l6-10M24-38l8-6" />
          <path d="M-26-14c8-5 15-4 20 0M6-14c8-5 15-4 20 0" stroke="#C8986A" strokeWidth="3.5" />
          {/* Little dust curl doodles */}
          <path d="M-54 46c-5-4-10 4-3 8M56 36c6-3 10 5 3 9" stroke="#9A8892" strokeWidth="2" />
        </g>
      )}

      {/* Soap Suds Crown (Scene 3 Bubble Bath) */}
      {sudsCrown && (
        <g fill="#FFFFFF" stroke="#2E2930" strokeWidth="2.8">
          <circle cx="-18" cy="-46" r="14" />
          <circle cx="0" cy="-56" r="18" />
          <circle cx="18" cy="-46" r="14" />
          <circle cx="0" cy="-42" r="16" stroke="none" />
        </g>
      )}

      {/* Cream Muzzle */}
      <ellipse cx="0" cy="4" rx="22" ry="15" fill="#FFFDF7" stroke="#2E2930" strokeWidth="2.4" />

      {/* Eyes (sleepy/tired if scruffy, sparkling happy if groomed!) */}
      {scruffy ? (
        <g>
          <circle cx="-16" cy="-10" r="5" fill="#2E2930" />
          <circle cx="16" cy="-10" r="5" fill="#2E2930" />
          {/* Droopy eyelids */}
          <path d="M-22-12h12M10-12h12" stroke="#DFB68A" strokeWidth="4" strokeLinecap="round" />
          <path d="M-22-13h12M10-13h12" stroke="#2E2930" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx="-16" cy="-10" r="5.5" fill="#2E2930" />
          <circle cx="-14" cy="-12" r="2" fill="#FFFDF7" />
          <circle cx="16" cy="-10" r="5.5" fill="#2E2930" />
          <circle cx="18" cy="-12" r="2" fill="#FFFDF7" />
        </g>
      )}

      {/* Rosy Blush Cheeks */}
      {blush && (
        <g fill="#F26D7D" opacity={scruffy ? 0.25 : 0.65}>
          <ellipse cx="-26" cy="2" rx="7" ry="4.5" />
          <ellipse cx="26" cy="2" rx="7" ry="4.5" />
        </g>
      )}

      {/* Nose */}
      <ellipse cx="0" cy="-1" rx="6.5" ry="4.5" fill="#2E2930" />
      <ellipse cx="-1.8" cy="-2.4" rx="2" ry="1.2" fill="#FFFDF7" opacity="0.7" />

      {/* Mouth / Tongue */}
      {scruffy ? (
        <path d="M-9 10c4-2 14-2 18 0" stroke="#2E2930" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      ) : (
        <>
          <path d="M-11 7c3 6 19 6 22 0" stroke="#2E2930" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          {tongue && (
            <path
              d="M-5 10c0 9 10 9 10 0Z"
              fill="#F26D7D"
              stroke="#2E2930"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          )}
        </>
      )}

      {/* Cute Bow-Tie / Collar */}
      {bow && (
        <g transform="translate(0 28)">
          <path d="M0 0C-14-14-28-12-28 2c0 12 14 14 28 2Z" fill={bowColor} stroke="#2E2930" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M0 0C14-14 28-12 28 2c0 12-14 14-28 2Z" fill={bowColor} stroke="#2E2930" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="0" cy="2" r="6" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.8" />
        </g>
      )}
    </g>
  )
}

/** Cute reusable cartoon human character (owner or groomer) */
function CartoonPerson({ x, y, shirt = '#F8C94C', hair = '#5A3A30', apron = false, armWave = false }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Legs */}
      <rect x="-18" y="64" width="13" height="36" rx="6" fill="#5BB5E8" stroke="#2E2930" strokeWidth="3" />
      <rect x="5" y="64" width="13" height="36" rx="6" fill="#5BB5E8" stroke="#2E2930" strokeWidth="3" />
      <ellipse cx="-11" cy="100" rx="10" ry="6" fill="#F26D7D" stroke="#2E2930" strokeWidth="2.8" />
      <ellipse cx="12" cy="100" rx="10" ry="6" fill="#F26D7D" stroke="#2E2930" strokeWidth="2.8" />

      {/* Torso / Sweater */}
      <rect x="-26" y="10" width="52" height="58" rx="18" fill={shirt} stroke="#2E2930" strokeWidth="3.2" />
      {apron && (
        <path
          d="M-20 26h40l4 42h-48l4-42Z"
          fill="#59C9A5"
          stroke="#2E2930"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      )}

      {/* Arm extending */}
      <motion.g
        style={{ transformOrigin: '24px 26px' }}
        animate={armWave ? { rotate: [-8, 12, -8] } : undefined}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M22 24l24 14" stroke={shirt} strokeWidth="13" strokeLinecap="round" />
        <path d="M22 24l24 14" stroke="#2E2930" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <circle cx="48" cy="39" r="7" fill="#FBD3B6" stroke="#2E2930" strokeWidth="2.6" />
      </motion.g>

      {/* Head */}
      <circle cx="0" cy="-16" r="26" fill="#FBD3B6" stroke="#2E2930" strokeWidth="3.2" />
      {/* Hair swoop */}
      <path
        d="M-26-18c0-20 12-30 28-30 18 0 26 12 24 28-8-10-16-12-26-8-10 4-18 4-26 10Z"
        fill={hair}
        stroke="#2E2930"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Smiling eyes + blush */}
      <circle cx="-9" cy="-14" r="3" fill="#2E2930" />
      <circle cx="9" cy="-14" r="3" fill="#2E2930" />
      <ellipse cx="-16" cy="-7" rx="4.5" ry="3" fill="#F26D7D" opacity="0.55" />
      <ellipse cx="16" cy="-7" rx="4.5" ry="3" fill="#F26D7D" opacity="0.55" />
      <path d="M-7-6c3 5 11 5 14 0" stroke="#2E2930" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </g>
  )
}

/** 4-point cartoon sparkle doodle */
function DoodleStar({ x, y, s = 1, fill = '#F8C94C' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M0-14l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z"
        fill={fill}
        stroke="#2E2930"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </g>
  )
}

/** HERO — Happy groomed pup on mint cushion surrounded by crayon bubbles & stars */
export function HeroCartoonSvg() {
  return (
    <svg viewBox="0 0 480 360" className="w-full h-full boil-line" role="img" aria-label="Hand-drawn cartoon puppy sitting on a mint cushion surrounded by bubbles, stars, and scissors">
      <SketchBackdrop tint="#DCF7ED" dotColor="#5BB5E8" />

      {/* Big rainbow crayon arcs behind pup */}
      <path d="M72 248a168 168 0 0 1 336 0" fill="none" stroke="#FFE4E8" strokeWidth="28" strokeLinecap="round" />
      <path d="M98 248a142 142 0 0 1 284 0" fill="none" stroke="#FFF5CC" strokeWidth="22" strokeLinecap="round" />
      <path d="M124 248a116 116 0 0 1 232 0" fill="none" stroke="#EFE7FD" strokeWidth="18" strokeLinecap="round" />

      {/* Plush Mint Cushion */}
      <ellipse cx="240" cy="286" rx="124" ry="34" fill="#59C9A5" stroke="#2E2930" strokeWidth="3.5" />
      <ellipse cx="240" cy="280" rx="100" ry="20" fill="#8FE0C4" opacity="0.7" />

      {/* Hero Pup */}
      <CartoonPup x={240} y={200} scale={1.25} bow bowColor="#F26D7D" />

      {/* Floating Soap Bubbles */}
      <motion.g animate={{ y: [0, -10, 0] }} transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}>
        <circle cx="96" cy="118" r="24" fill="#5BB5E8" fillOpacity="0.28" stroke="#2E2930" strokeWidth="2.8" />
        <path d="M84 108c4-5 10-6 14-4" stroke="#FFFDF7" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="132" cy="76" r="12" fill="#F26D7D" fillOpacity="0.3" stroke="#2E2930" strokeWidth="2.4" />
      </motion.g>

      <motion.g animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}>
        <circle cx="388" cy="114" r="20" fill="#F26D7D" fillOpacity="0.28" stroke="#2E2930" strokeWidth="2.8" />
        <path d="M379 105c3-4 8-5 11-3" stroke="#FFFDF7" strokeWidth="3" strokeLinecap="round" />
        <circle cx="358" cy="72" r="11" fill="#5BB5E8" fillOpacity="0.35" stroke="#2E2930" strokeWidth="2.4" />
      </motion.g>

      {/* Stars */}
      <DoodleStar x={76} y={214} s={1.1} fill="#F8C94C" />
      <DoodleStar x={408} y={204} s={1.2} fill="#F8C94C" />
      <DoodleStar x={182} y={56} s={0.75} fill="#A682E8" />
      <DoodleStar x={306} y={58} s={0.8} fill="#F26D7D" />

      {/* Cute floating doodle scissors */}
      <motion.g
        transform="translate(88 264) rotate(-25)"
        animate={{ rotate: [-28, -18, -28] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        <circle cx="-10" cy="0" r="8" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.6" />
        <circle cx="10" cy="0" r="8" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.6" />
        <path d="M-4-4L12-30M4-4L-12-30" stroke="#2E2930" strokeWidth="3.2" strokeLinecap="round" />
      </motion.g>
    </svg>
  )
}

/** SCENE 1 — Customer Arrives with Pet at the Cute Salon Door */
export function Scene1ArrivalSvg() {
  return (
    <svg viewBox="0 0 480 360" className="w-full h-full boil-line" role="img" aria-label="Smiling owner walking scruffy puppy into PawGlow coral arched door greeted by employee holding a bone treat">
      <SketchBackdrop tint="#FFE4E8" dotColor="#F8C94C" />

      {/* Cute Coral-Pink Arched Salon Door */}
      <path
        d="M276 304V112c0-46 32-72 74-72s74 26 74 72v192H276Z"
        fill="#F26D7D"
        stroke="#2E2930"
        strokeWidth="3.6"
      />
      <path
        d="M294 304V120c0-34 24-54 56-54s56 20 56 54v184H294Z"
        fill="#FFF5CC"
        stroke="#2E2930"
        strokeWidth="3"
      />
      {/* Tiny hanging sign on door */}
      <rect x="314" y="96" width="72" height="30" rx="8" fill="#FFFDF7" stroke="#2E2930" strokeWidth="2.8" />
      <text x="350" y="116" textAnchor="middle" fill="#2E2930" fontFamily="Fredoka" fontWeight="700" fontSize="13">
        OPEN ♥
      </text>

      {/* Friendly potted doodle plant */}
      <path d="M244 266h34l-6 38h-22l-6-38Z" fill="#A682E8" stroke="#2E2930" strokeWidth="2.8" />
      <path d="M261 266c-14-18-24-22-18-36 10 2 18 14 18 26 4-16 14-28 24-26 4 14-8 24-24 36Z" fill="#59C9A5" stroke="#2E2930" strokeWidth="2.6" />

      {/* Smiling Owner */}
      <CartoonPerson x={86} y={196} shirt="#F8C94C" hair="#5A3A30" />

      {/* Sky-blue Leash */}
      <path d="M132 235c20 34 36 32 54 14" stroke="#5BB5E8" strokeWidth="3.6" strokeLinecap="round" fill="none" />

      {/* Fluffy Scruffy Puppy arriving */}
      <CartoonPup x={198} y={248} scale={0.76} scruffy />

      {/* Friendly Groomer holding out bone treat */}
      <CartoonPerson x={386} y={196} shirt="#FFFDF7" hair="#2E2930" apron armWave />
      {/* Bone biscuit treat! */}
      <motion.g
        transform="translate(328 214) rotate(-18)"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <rect x="-14" y="-6" width="28" height="12" rx="4" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.6" />
        <circle cx="-15" cy="-5" r="5" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.5" />
        <circle cx="-15" cy="5" r="5" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.5" />
        <circle cx="15" cy="-5" r="5" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.5" />
        <circle cx="15" cy="5" r="5" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.5" />
      </motion.g>

      {/* Sun doodle */}
      <circle cx="62" cy="64" r="24" fill="#F8C94C" stroke="#2E2930" strokeWidth="3" />
      <DoodleStar x={156} y={84} s={0.8} fill="#F26D7D" />
    </svg>
  )
}

/** SCENE 2 — Friendly Care, Clipboard Check-In & Floating Hearts */
export function Scene2CheckInSvg() {
  return (
    <svg viewBox="0 0 480 360" className="w-full h-full boil-line" role="img" aria-label="Friendly groomer petting happy wagging puppy with clipboard and floating crayon hearts">
      <SketchBackdrop tint="#DCF7ED" dotColor="#59C9A5" />

      {/* Cute grooming counter mat */}
      <rect x="76" y="256" width="328" height="46" rx="16" fill="#EFE7FD" stroke="#2E2930" strokeWidth="3.4" />
      <rect x="92" y="248" width="296" height="14" rx="7" fill="#F26D7D" stroke="#2E2930" strokeWidth="2.8" />

      {/* Friendly Groomer */}
      <CartoonPerson x={138} y={160} shirt="#FFFDF7" hair="#2E2930" apron armWave />

      {/* Wooden Clipboard Doodle */}
      <g transform="translate(88 186) rotate(-12)">
        <rect x="-24" y="-32" width="48" height="62" rx="6" fill="#F8C94C" stroke="#2E2930" strokeWidth="3" />
        <rect x="-18" y="-22" width="36" height="44" rx="3" fill="#FFFDF7" stroke="#2E2930" strokeWidth="2.2" />
        <rect x="-10" y="-38" width="20" height="10" rx="3" fill="#59C9A5" stroke="#2E2930" strokeWidth="2.4" />
        <path d="M-12-8h24M-12 2h20M-12 12h16" stroke="#2E2930" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Happy Wagging Pup */}
      <CartoonPup x={294} y={182} scale={0.98} wagging />

      {/* Floating Crayon Hearts */}
      <motion.g animate={{ y: [0, -14, 0], opacity: [0.7, 1, 0.7] }} transition={{ duration: 2.8, repeat: Infinity }}>
        <path
          d="M226 106c-12-10-20-18-20-28 0-7 6-12 12-12 5 0 8 3 8 7 0-4 3-7 8-7 6 0 12 5 12 12 0 10-8 18-20 28Z"
          fill="#F26D7D"
          stroke="#2E2930"
          strokeWidth="2.6"
        />
      </motion.g>
      <motion.g animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }} transition={{ duration: 3.4, repeat: Infinity, delay: 0.7 }}>
        <path
          d="M368 118c-9-7-15-13-15-21 0-5 4-9 9-9 4 0 6 2 6 5 0-3 2-5 6-5 5 0 9 4 9 9 0 8-6 14-15 21Z"
          fill="#F8C94C"
          stroke="#2E2930"
          strokeWidth="2.4"
        />
      </motion.g>
      <DoodleStar x={296} y={66} s={0.9} fill="#A682E8" />
    </svg>
  )
}

/** SCENE 3 — Joyful Bubble Bath, Soap Suds Crown & Rubber Ducky */
export function Scene3BubbleBathSvg() {
  return (
    <svg viewBox="0 0 480 360" className="w-full h-full boil-line" role="img" aria-label="Giggling puppy in a sky-blue bathtub filled with soap bubbles and a yellow rubber ducky">
      <SketchBackdrop tint="#DFF2FC" dotColor="#5BB5E8" />

      {/* Cute Bathroom Tile Scribbles */}
      <path d="M58 94h364M58 148h364" stroke="#5BB5E8" strokeWidth="2.5" strokeDasharray="12 10" opacity="0.35" />

      {/* Pup peeking joyfully out of tub */}
      <CartoonPup x={228} y={168} scale={0.95} sudsCrown wagging={false} />

      {/* Tub Clawfeet */}
      <path d="M108 292c-8 14-2 22 10 20M372 292c8 14 2 22-10 20" stroke="#F8C94C" strokeWidth="9" strokeLinecap="round" />

      {/* Sky-Blue Clawfoot Bathtub */}
      <path
        d="M84 218h312c0 60-32 82-156 82S84 278 84 218Z"
        fill="#5BB5E8"
        stroke="#2E2930"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
      <rect x="74" y="206" width="332" height="20" rx="10" fill="#FFFDF7" stroke="#2E2930" strokeWidth="3.2" />

      {/* Fluffy White Foam Clouds overflowing top */}
      <g fill="#FFFFFF" stroke="#2E2930" strokeWidth="2.8">
        <circle cx="116" cy="204" r="18" />
        <circle cx="148" cy="198" r="22" />
        <circle cx="182" cy="206" r="16" />
        <circle cx="290" cy="204" r="18" />
        <circle cx="322" cy="198" r="22" />
        <circle cx="358" cy="204" r="18" />
      </g>

      {/* Bobbing Sunshine-Yellow Rubber Ducky! */}
      <motion.g
        transform="translate(332 174)"
        animate={{ y: [0, -6, 0], rotate: [-4, 5, -4] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M-22 10c14 0 22-8 26-2 6 8-2 22-18 22-14 0-24-8-22-18 1-4 8-2 14-2Z"
          fill="#F8C94C"
          stroke="#2E2930"
          strokeWidth="2.6"
        />
        <circle cx="-10" cy="-2" r="11" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.6" />
        <path d="M-20-2l-10 3 10 3" fill="#F26D7D" stroke="#2E2930" strokeWidth="2.2" />
        <circle cx="-13" cy="-4" r="2" fill="#2E2930" />
      </motion.g>

      {/* Rising Hand-Drawn Soap Bubbles */}
      <motion.g animate={{ y: [0, -18, 0] }} transition={{ duration: 3.2, repeat: Infinity }}>
        <circle cx="98" cy="126" r="20" fill="#5BB5E8" fillOpacity="0.28" stroke="#2E2930" strokeWidth="2.6" />
        <circle cx="142" cy="76" r="14" fill="#F26D7D" fillOpacity="0.3" stroke="#2E2930" strokeWidth="2.4" />
      </motion.g>
      <motion.g animate={{ y: [0, -15, 0] }} transition={{ duration: 3.8, repeat: Infinity, delay: 0.8 }}>
        <circle cx="384" cy="112" r="22" fill="#F26D7D" fillOpacity="0.25" stroke="#2E2930" strokeWidth="2.6" />
        <circle cx="338" cy="68" r="12" fill="#5BB5E8" fillOpacity="0.32" stroke="#2E2930" strokeWidth="2.4" />
      </motion.g>

      {/* Splash scribbles */}
      <path d="M168 112c-8-14-14-16-20-8M306 108c10-12 18-10 18 0" stroke="#5BB5E8" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** SCENE 4 — Salon Haircut, Styling Chair, Scissors & Flying Fur Puffs */
export function Scene4HaircutSvg() {
  return (
    <svg viewBox="0 0 480 360" className="w-full h-full boil-line" role="img" aria-label="Fluffy puppy sitting on a lavender salon chair getting trimmed with snipping scissors and flying fur puffs">
      <SketchBackdrop tint="#EFE7FD" dotColor="#A682E8" />

      {/* Cute Salon Chair */}
      <rect x="164" y="232" width="152" height="22" rx="11" fill="#A682E8" stroke="#2E2930" strokeWidth="3.4" />
      <rect x="228" y="254" width="24" height="44" rx="4" fill="#F8C94C" stroke="#2E2930" strokeWidth="3.2" />
      <path d="M192 298h96" stroke="#2E2930" strokeWidth="6" strokeLinecap="round" />

      {/* Cute Happy Puppy */}
      <CartoonPup x={240} y={164} scale={0.96} />

      {/* Animated Snipping Scissors! */}
      <motion.g
        transform="translate(120 132) rotate(-18)"
        animate={{ rotate: [-28, -6, -28] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="-12" cy="18" r="10" fill="#F26D7D" stroke="#2E2930" strokeWidth="2.8" />
        <circle cx="12" cy="18" r="10" fill="#F26D7D" stroke="#2E2930" strokeWidth="2.8" />
        <path d="M-4 10L16-34M4 10L-16-34" stroke="#2E2930" strokeWidth="4" strokeLinecap="round" />
        <circle cx="0" cy="-6" r="3.5" fill="#F8C94C" stroke="#2E2930" strokeWidth="2" />
      </motion.g>

      {/* Cute Sky-Blue Comb Doodle */}
      <motion.g
        transform="translate(362 150) rotate(24)"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <rect x="-32" y="-12" width="64" height="16" rx="8" fill="#5BB5E8" stroke="#2E2930" strokeWidth="2.8" />
        {[-22, -12, -2, 8, 18].map((tx) => (
          <line key={tx} x1={tx} y1="4" x2={tx} y2="18" stroke="#2E2930" strokeWidth="2.8" strokeLinecap="round" />
        ))}
      </motion.g>

      {/* Tiny Flying Fur Puffs */}
      <motion.g animate={{ x: [0, -14, 0], y: [0, -10, 0] }} transition={{ duration: 2.6, repeat: Infinity }}>
        <circle cx="150" cy="84" r="9" fill="#F4C998" stroke="#2E2930" strokeWidth="2.2" />
        <circle cx="136" cy="100" r="6" fill="#F4C998" stroke="#2E2930" strokeWidth="2" />
      </motion.g>
      <motion.g animate={{ x: [0, 14, 0], y: [0, -8, 0] }} transition={{ duration: 2.9, repeat: Infinity, delay: 0.4 }}>
        <circle cx="332" cy="88" r="8" fill="#F4C998" stroke="#2E2930" strokeWidth="2.2" />
        <circle cx="348" cy="104" r="5.5" fill="#F4C998" stroke="#2E2930" strokeWidth="2" />
      </motion.g>

      <DoodleStar x={240} y={56} s={0.95} fill="#F8C94C" />
    </svg>
  )
}

/** SCENE 5 — Makeup, Pawdicure, Perfume Cloud & Red Bow */
export function Scene5MakeupBowSvg() {
  return (
    <svg viewBox="0 0 480 360" className="w-full h-full boil-line" role="img" aria-label="Sparkly cartoon puppy with rosy blush, bright red bow-tie, perfume cloud puff, and yellow stars">
      <SketchBackdrop tint="#FFF5CC" dotColor="#F26D7D" />

      {/* Big Glow Halo */}
      <circle cx="240" cy="186" r="118" fill="#FFFDF7" stroke="#F8C94C" strokeWidth="5" strokeDasharray="14 10" />

      {/* Sparkling Groomed Pup with Red Bow */}
      <CartoonPup x={240} y={196} scale={1.12} bow bowColor="#F26D7D" blush />

      {/* Vintage Perfume Spray Bottle & Cloud Puff */}
      <g transform="translate(86 196)">
        <rect x="-20" y="-4" width="40" height="44" rx="14" fill="#A682E8" stroke="#2E2930" strokeWidth="3" />
        <rect x="-8" y="-18" width="16" height="14" rx="4" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.6" />
        {/* Bulb pump */}
        <path d="M-8-12h-16" stroke="#2E2930" strokeWidth="2.6" />
        <circle cx="-30" cy="-12" r="9" fill="#F26D7D" stroke="#2E2930" strokeWidth="2.6" />
        {/* Perfume spritz dots */}
        <motion.g animate={{ opacity: [0.3, 1, 0.3], x: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <circle cx="24" cy="-20" r="4" fill="#F26D7D" />
          <circle cx="38" cy="-28" r="5" fill="#F8C94C" />
          <circle cx="34" cy="-10" r="3.5" fill="#5BB5E8" />
        </motion.g>
      </g>

      {/* Cute Paw-Balm Jar */}
      <g transform="translate(390 226)">
        <rect x="-22" y="-12" width="44" height="32" rx="10" fill="#59C9A5" stroke="#2E2930" strokeWidth="2.8" />
        <rect x="-26" y="-22" width="52" height="12" rx="5" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.6" />
        <circle cx="0" cy="4" r="6" fill="#FFFDF7" />
      </g>

      {/* Bursting Sunshine Yellow Stars */}
      <motion.g animate={{ scale: [0.85, 1.18, 0.85] }} transition={{ duration: 2.2, repeat: Infinity }}>
        <DoodleStar x={126} y={90} s={1.1} fill="#F8C94C" />
      </motion.g>
      <motion.g animate={{ scale: [0.9, 1.22, 0.9] }} transition={{ duration: 2.6, repeat: Infinity, delay: 0.4 }}>
        <DoodleStar x={356} y={84} s={1.2} fill="#F8C94C" />
      </motion.g>
      <DoodleStar x={386} y={148} s={0.85} fill="#F26D7D" />
      <DoodleStar x={98} y={136} s={0.75} fill="#5BB5E8" />
    </svg>
  )
}

/** SCENE 6 — Pixel-Aligned BEFORE vs AFTER Cartoon Plates */
export function Scene6BeforeSvg() {
  return (
    <svg viewBox="0 0 480 360" className="w-full h-full" role="img" aria-label="Before grooming: scruffy slightly sleepy cartoon puppy">
      <SketchBackdrop tint="#EAE4E8" dotColor="#9B909C" />
      {/* Little scruffy cloud doodles */}
      <path d="M90 112c16-12 36 0 40 10M358 106c14-10 34 2 38 12" stroke="#8C808E" strokeWidth="3" strokeLinecap="round" fill="none" />
      <CartoonPup x={240} y={196} scale={1.18} scruffy bow={false} blush={false} tongue={false} wagging={false} />
      <text x="240" y="330" textAnchor="middle" fill="#665C69" fontFamily="Gaegu" fontWeight="700" fontSize="22">
        Needs a bubble bath!
      </text>
    </svg>
  )
}

export function Scene6AfterSvg() {
  return (
    <svg viewBox="0 0 480 360" className="w-full h-full" role="img" aria-label="After grooming: sparkling fluffy cartoon puppy wearing a bright red bow tie">
      <SketchBackdrop tint="#FFF5CC" dotColor="#F26D7D" />
      <circle cx="240" cy="186" r="126" fill="#FFE4E8" opacity="0.65" />
      <DoodleStar x={110} y={96} s={1.15} fill="#F8C94C" />
      <DoodleStar x={372} y={92} s={1.25} fill="#F8C94C" />
      <DoodleStar x={88} y={214} s={0.85} fill="#5BB5E8" />
      <DoodleStar x={392} y={208} s={0.9} fill="#59C9A5" />
      <CartoonPup x={240} y={196} scale={1.18} scruffy={false} bow bowColor="#F26D7D" blush tongue wagging />
      <text x="240" y="330" textAnchor="middle" fill="#F26D7D" fontFamily="Fredoka" fontWeight="700" fontSize="22">
        Sparkly &amp; Ready for Hugs! ★
      </text>
    </svg>
  )
}

