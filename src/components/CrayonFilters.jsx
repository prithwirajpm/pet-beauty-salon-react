/** Global hidden SVG filter definitions for authentic wax-crayon line boil */
export function CrayonSvgFilters() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <filter id="crayon-boil-1">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="crayon-boil-2">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="G" yChannelSelector="R" />
        </filter>
        <filter id="crayon-boil-3">
          <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="2" seed="15" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" xChannelSelector="R" yChannelSelector="B" />
        </filter>
      </defs>
    </svg>
  )
}

/** Chunky hand-drawn crayon paw doodle */
export function CrayonPaw({ className = 'w-6 h-6', fill = '#F26D7D', stroke = '#2E2930' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 21c-5 0-9 3.6-8.6 7.6.3 2.5 2.4 4.2 4.6 4.1 1.6-.1 2.7-.8 4-.8s2.4.7 4 .8c2.2.1 4.3-1.6 4.6-4.1.4-4-3.6-7.6-8.6-7.6Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="10.2" cy="17.8" rx="3.4" ry="4.4" transform="rotate(-18 10.2 17.8)" fill={fill} stroke={stroke} strokeWidth="2.3" />
      <ellipse cx="16.2" cy="12" rx="3.2" ry="4.3" transform="rotate(-5 16.2 12)" fill={fill} stroke={stroke} strokeWidth="2.3" />
      <ellipse cx="24" cy="12" rx="3.2" ry="4.3" transform="rotate(6 24 12)" fill={fill} stroke={stroke} strokeWidth="2.3" />
      <ellipse cx="29.8" cy="17.8" rx="3.4" ry="4.4" transform="rotate(18 29.8 17.8)" fill={fill} stroke={stroke} strokeWidth="2.3" />
    </svg>
  )
}

/** Hand-drawn crayon heart doodle */
export function CrayonHeart({ className = 'w-6 h-6', fill = '#F26D7D' }) {
  return (
    <svg viewBox="0 0 36 34" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 30C12 24.5 4 19.5 4 11.5 4 7 7.5 4 11.8 4c2.8 0 4.8 1.5 6.2 3.8C19.4 5.5 21.4 4 24.2 4 28.5 4 32 7 32 11.5 32 19.5 24 24.5 18 30Z"
        fill={fill}
        stroke="#2E2930"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.5 9.5c-.8 1-.9 2.3-.5 3.4" stroke="#FFFDF7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/** Hand-drawn sunshine crayon star doodle */
export function CrayonStar({ className = 'w-6 h-6', fill = '#F8C94C' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 3.2l4.2 9.2 9.8 1-7.4 6.6 2.2 9.8L18 24.5l-8.8 5.3 2.2-9.8-7.4-6.6 9.8-1L18 3.2Z"
        fill={fill}
        stroke="#2E2930"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Cute rubber ducky doodle for Scene 3 Bubble Bath */
export function RubberDuckDoodle({ className = 'w-12 h-11' }) {
  return (
    <svg viewBox="0 0 56 50" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 31c-2 0-4 2-3.5 5 1 6.5 8 10 19.5 10 12.5 0 20-4.5 20-12 0-4.5-3.2-7.5-7.5-7.5-2.5 0-4.5 1.2-6 2-2.2 1.2-4.8 1.2-6.5-.5-.6-.6-1-1.5-1.2-2.5 2.5-1.6 4.2-4.5 4.2-7.8 0-5.2-4.2-9.2-9.4-9.2-5.2 0-9.4 4-9.4 9.2 0 4.4 3 8.1 7.2 9-.4 2.2-2 4.3-5.4 4.3Z"
        fill="#F8C94C"
        stroke="#2E2930"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Beak */}
      <path d="M12.5 17.5L5 20l7.5 3" fill="#F26D7D" stroke="#2E2930" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Eye */}
      <circle cx="17.5" cy="15.5" r="1.9" fill="#2E2930" />
      {/* Wing */}
      <path d="M27 32c3 4 9 4.5 12 1" stroke="#2E2930" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

/** Cute hand-drawn bow-tie doodle */
export function CrayonBow({ className = 'w-14 h-9', color = '#F26D7D' }) {
  return (
    <svg viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
      <path d="M32 20C21 7 7 6 5 19c-1.5 11 12 15 27 3Z" fill={color} stroke="#2E2930" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M32 20C43 7 57 6 59 19c1.5 11-12 15-27 3Z" fill={color} stroke="#2E2930" strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="32" cy="20" r="5.5" fill="#F8C94C" stroke="#2E2930" strokeWidth="2.6" />
    </svg>
  )
}

/** Smiling crayon paw waving goodbye for Footer */
export function SmilingWavePaw({ className = 'w-20 h-20' }) {
  return (
    <div className={`inline-block animate-paw-wave ${className}`}>
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full" aria-hidden="true">
        <path
          d="M40 34c-11 0-20 8.5-19.2 18.5.7 7.5 6.8 14 19.2 14s18.5-6.5 19.2-14C60 42.5 51 34 40 34Z"
          fill="#F26D7D"
          stroke="#2E2930"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <ellipse cx="19" cy="30" rx="7.5" ry="9.5" transform="rotate(-18 19 30)" fill="#F8C94C" stroke="#2E2930" strokeWidth="3" />
        <ellipse cx="32" cy="18" rx="7" ry="9.2" transform="rotate(-6 32 18)" fill="#59C9A5" stroke="#2E2930" strokeWidth="3" />
        <ellipse cx="48" cy="18" rx="7" ry="9.2" transform="rotate(6 48 18)" fill="#5BB5E8" stroke="#2E2930" strokeWidth="3" />
        <ellipse cx="61" cy="30" rx="7.5" ry="9.5" transform="rotate(18 61 30)" fill="#A682E8" stroke="#2E2930" strokeWidth="3" />
        {/* Cute smiley face on paw pad */}
        <circle cx="33.5" cy="48" r="2.3" fill="#2E2930" />
        <circle cx="46.5" cy="48" r="2.3" fill="#2E2930" />
        <path d="M34 54.5c2 3 10 3 12 0" stroke="#2E2930" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="28" cy="52" r="2.6" fill="#FFE4E8" opacity="0.9" />
        <circle cx="52" cy="52" r="2.6" fill="#FFE4E8" opacity="0.9" />
        {/* Wave motion ticks */}
        <path d="M70 14c3 3 4 7 4 10" stroke="#2E2930" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M74 9c3.5 3.5 5 8 5 12" stroke="#2E2930" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
      </svg>
    </div>
  )
}

/** Playful crayon squiggle underline */
export function ScribbleUnderline({ color = '#F26D7D', className = 'w-full h-4' }) {
  return (
    <svg viewBox="0 0 220 18" fill="none" className={className} preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M4 11c26-7 54 6 82-2s56 7 84-2c18-5 34 3 46-1"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

