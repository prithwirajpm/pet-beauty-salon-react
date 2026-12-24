# PawGlow Pet Spa — Hand-Drawn Crayon Cartoon Website

A playful, hand-drawn wax-crayon & colored-pencil cartoon website for **PawGlow Pet Spa**, built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **lucide-react**.

Instead of a plain corporate layout, the site feels like a charming animated children's sketchbook—complete with warm paper grain, wobbly hand-drawn outlines, stop-motion line-boil SVG filters, tilted sticker cards, and a scroll-driven 6-scene cartoon grooming story.

## Features

- **Sketchbook Paper & Wax Crayon Aesthetic** — Textured cream paper (`#FFFDF7`), vibrant crayon shades (Coral `#F26D7D`, Sky Blue `#5BB5E8`, Sunshine Yellow `#F8C94C`, Mint `#59C9A5`, Lavender `#A682E8`), charcoal pencil outlines (`#2E2930`), and hand-lettered **Fredoka**, **Patrick Hand**, **Gaegu**, and **Caveat** typography.
- **Stop-Motion "Line Boil" Animation** — Global SVG `feTurbulence` + `feDisplacementMap` filters (`#crayon-boil-1/2/3`) give outlines and cartoon scenes a cozy hand-drawn wiggle. Respects `prefers-reduced-motion`.
- **Custom Animated Cartoon SVGs** — Lightweight, resolution-independent vector cartoon scenes featuring wagging tails, bouncing bone treats, floating bubbles, a bobbing rubber ducky, snipping scissors with flying fur puffs, perfume mist puffs, and bursting stars.
- **6-Scene Scroll-Driven Cartoon Journey** — A winding dashed crayon paw-print trail (`useScroll` + `useTransform`) guides visitors from:
  1. Customer Arrives with Pet
  2. Friendly Care & Check-In
  3. Bubble Bath & Spa
  4. Salon Haircut & Styling
  5. Makeup, Pawdicure & Cute Bow
  6. Happy Reveal & Pickup
- **Interactive Before vs. After Slider** — Draggable comparison card (touch, mouse, and keyboard arrow support) showing **Scruffy → Sparkly!** with quick toggles and heart/star burst reactions.
- **Sticker Grooming Packages & WhatsApp Booking** — Tilted sticker cards with diagonal crayon-scribble hover effects, `Dog` / `Cat` and size selectors, live `₹` (INR) price calculation, optional add-ons, a quick booking modal, and pre-filled WhatsApp appointment links.
- **Doodle Map Footer** — Hand-drawn map illustration, salon address, opening hours, phone link, Instagram link, and a smiling animated crayon paw waving goodbye.

## Project Structure

```text
src/
├── App.jsx                         # Root layout with global SVG filters & booking modal state
├── main.jsx                        # Vite React entry point
├── index.css                       # Tailwind v4 theme, paper texture, wobbly borders & keyframes
├── data/
│   └── crayonData.js               # Salon info, WhatsApp number, scenes, services, packages & add-ons
└── components/
    ├── CrayonFilters.jsx           # SVG boil filters + reusable doodle icons (paw, heart, star, duck, bow)
    ├── CrayonNavbar.jsx            # Sticky hand-drawn navbar & mobile sticker drawer
    ├── CartoonHero.jsx             # "Scruffy In, Sparkly Out!" hero banner
    ├── CartoonScenesSvg.jsx        # Animated hand-drawn cartoon illustrations (Hero + Scenes 1–6)
    ├── CartoonStory.jsx            # 6-scene scroll story with dotted paw trail & services board
    ├── CrayonBeforeAfter.jsx       # Interactive draggable Before vs. After slider
    ├── StickerPackages.jsx         # Tilted INR package calculator & WhatsApp booking bar
    ├── CrayonBookingModal.jsx      # Quick appointment popup modal
    └── CrayonFooter.jsx            # Hand-drawn map card, salon info & waving paw goodbye
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

> **Windows PowerShell tip:** If script execution policy blocks `npm`, run `npm.cmd install` / `npm.cmd run dev`.

## Customization

Edit [`src/data/crayonData.js`](src/data/crayonData.js) to update:
- **Salon Name & Contact Info** (`SALON_INFO.name`, `SALON_INFO.whatsappNumber`, `SALON_INFO.address`, `SALON_INFO.hours`, `SALON_INFO.instagram`)
- **Cartoon Story Copy** (`CARTOON_SCENES`)
- **Pricing & Add-Ons** (`SIZE_OPTIONS`, `PACKAGES`, `ADD_ONS`) in `₹` INR

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)

