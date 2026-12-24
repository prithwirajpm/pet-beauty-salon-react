export const SALON_INFO = {
  name: 'PawGlow Pet Spa',
  tagline: 'Hand-Drawn Cartoon Grooming & Happy Paw Parlour',
  whatsappNumber: '919876543210',
  phoneDisplay: '+91 98765 43210',
  address: '24 Blossom Lane, Panampilly Nagar, Kochi 682036',
  landmark: 'Next to the big yellow bakery & duck pond!',
  hours: 'Tue – Sun · 9:30 AM – 8:00 PM',
  closedNote: 'Mondays: Nap & deep bubble-clean day!',
  instagram: 'https://instagram.com/pawglowpetspa',
}

export const CARTOON_SCENES = [
  {
    id: 'scene-1',
    num: '01',
    badge: 'Scene 1',
    title: 'Customer Arrives with Pet!',
    doodleNote: 'knock knock! treats inside!',
    bgColor: '#FFE4E8',
    accent: '#F26D7D',
    tilt: '-1.5deg',
    effect: 'paws',
    duration: '10 mins',
    text: 'A smiling owner walks right through our big coral-pink salon door with a fluffy, slightly scruffy buddy—and our friendly groomer greets them at paw level with a yummy bone biscuit!',
    stickers: ['Warm Hello!', 'Free Treat!', 'No Scary Echoes'],
  },
  {
    id: 'scene-2',
    num: '02',
    badge: 'Scene 2',
    title: 'Friendly Care & Check-In',
    doodleNote: 'wag wag wag! ♥',
    bgColor: '#DCF7ED',
    accent: '#59C9A5',
    tilt: '1.2deg',
    effect: 'hearts',
    duration: '10 mins',
    text: 'Before any bubbles begin, we give gentle belly rubs, check coat & skin notes on our cute wooden clipboard, and plan the comfiest haircut for your furry friend!',
    stickers: ['Clipboard Check', 'Gentle Belly Rubs', 'Custom Coat Plan'],
  },
  {
    id: 'scene-3',
    num: '03',
    badge: 'Scene 3',
    title: 'Bubble Bath & Spa!',
    doodleNote: 'splish splash quack!',
    bgColor: '#DFF2FC',
    accent: '#5BB5E8',
    tilt: '-1.2deg',
    effect: 'bubbles',
    duration: '25 mins',
    text: 'Hop into the sky-blue tub! Piles of cloud-soft soap suds, tearless yummy shampoos, floating blue & pink bubbles, warm rinses, and a silly yellow rubber ducky friend!',
    stickers: ['Tearless Wash', 'Rubber Ducky Fun', 'Fluffy Foam Crown'],
  },
  {
    id: 'scene-4',
    num: '04',
    badge: 'Scene 4',
    title: 'Salon Haircut & Styling',
    doodleNote: 'snip snip floof!',
    bgColor: '#EFE7FD',
    accent: '#A682E8',
    tilt: '1.5deg',
    effect: 'scissors',
    duration: '35 mins',
    text: 'Zoom into the styling chair! Soft low-noise fluff drying, tangle-free brushing, and playful scissor trims send tiny fur puffs flying until a round Teddy Bear silhouette appears!',
    stickers: ['Teddy Bear Cut', 'Summer Trim', 'Lion Cut', 'Quiet Dryer'],
  },
  {
    id: 'scene-5',
    num: '05',
    badge: 'Scene 5',
    title: 'Makeup, Pawdicure & Cute Bow',
    doodleNote: 'ta-da! so sparkly!',
    bgColor: '#FFF5CC',
    accent: '#F8C94C',
    tilt: '-1.4deg',
    effect: 'stars',
    duration: '20 mins',
    text: 'Sparkly yellow stars burst everywhere! Smooth rounded nails, soothing paw balm, blueberry tear-stain wash, pet-safe blush & gloss, a puff of floral perfume, and a bright red bow-tie!',
    stickers: ['Nail Buff & Balm', 'Red Bow-Tie', 'Pet-Safe Gloss', 'Perfume Puff'],
  },
  {
    id: 'scene-6',
    num: '06',
    badge: 'Scene 6',
    title: 'Happy Reveal & Pickup!',
    doodleNote: 'drag to compare! ↻',
    bgColor: '#FFE4E8',
    accent: '#F26D7D',
    tilt: '0.8deg',
    effect: 'reveal',
    duration: 'Pure Joy!',
    text: 'Boing! Out jumps a sparkling, super-fluffy pup straight into their owner’s arms! Slide our scribbled Before vs. After card to see the cartoon makeover magic!',
    stickers: ['Mega Tail Wag', 'Photo Keepsake', 'Happy Reunion'],
  },
]

export const SERVICES_STICKERS = [
  { title: 'Bubble Bath', desc: 'Warm sudsy soak + tearless shampoo + ducky fun!', color: '#DFF2FC', accent: '#5BB5E8', tilt: '-2deg' },
  { title: 'Fluff & Haircut', desc: 'Low-noise drying, combing & cute breed trims.', color: '#EFE7FD', accent: '#A682E8', tilt: '1.8deg' },
  { title: 'Pawdicure Spa', desc: 'Gentle nail filing + cozy organic paw balm.', color: '#DCF7ED', accent: '#59C9A5', tilt: '-1.2deg' },
  { title: 'Bow & Sparkle', desc: 'Blueberry facial, pet-safe mist & bright bow-tie!', color: '#FFF5CC', accent: '#F8C94C', tilt: '2.2deg' },
]

export const SIZE_OPTIONS = {
  dog: [
    { id: 'small', label: 'Small', sub: 'Under 8 kg' },
    { id: 'medium', label: 'Medium', sub: '8–20 kg' },
    { id: 'large', label: 'Large', sub: '20+ kg' },
  ],
  cat: [
    { id: 'small', label: 'Short', sub: 'Sleek coat' },
    { id: 'medium', label: 'Fluffy', sub: 'Double coat' },
    { id: 'large', label: 'Extra Plush', sub: 'Long fur' },
  ],
}

export const PACKAGES = [
  {
    id: 'bubble',
    name: 'Bubble Bath',
    stickerTag: 'Splish Splash!',
    note: 'Fresh, sudsy & cuddle-soft!',
    duration: '50–65 mins',
    bg: '#DFF2FC',
    accent: '#5BB5E8',
    tilt: '-2.2deg',
    prices: {
      dog: { small: 899, medium: 1299, large: 1699 },
      cat: { small: 999, medium: 1399, large: 1799 },
    },
    features: [
      'Warm sky-blue hydro bubble bath',
      'Tearless organic shampoo & brush',
      'Low-noise cozy blow dry',
      'Gentle nail trim & ear tidy',
      'Light floral spritz puff',
    ],
  },
  {
    id: 'full',
    name: 'Full Haircut & Spa',
    stickerTag: 'Fan Fave! ★',
    note: 'Complete cartoon glow-up & cut!',
    duration: '85–110 mins',
    bg: '#FFE4E8',
    accent: '#F26D7D',
    tilt: '1deg',
    popular: true,
    prices: {
      dog: { small: 1499, medium: 1999, large: 2599 },
      cat: { small: 1599, medium: 2199, large: 2699 },
    },
    features: [
      'Everything in Bubble Bath',
      'Teddy Bear / Summer / Lion Cut',
      'Blueberry tear-stain facial wash',
      'Warm paw balm massage & filing',
      'Cute satin bow-tie or bandana!',
    ],
  },
  {
    id: 'party',
    name: 'Party Makeup & Glow-Up',
    stickerTag: 'Super VIP!',
    note: 'Red-carpet sparkle & photo fun!',
    duration: '120–140 mins',
    bg: '#FFF5CC',
    accent: '#F8C94C',
    tilt: '2.4deg',
    prices: {
      dog: { small: 2299, medium: 2999, large: 3699 },
      cat: { small: 2399, medium: 2999, large: 3599 },
    },
    features: [
      'Everything in Full Haircut & Spa',
      'Pet-safe pastel coat chalk & gloss',
      'Silky de-shedding coat mask',
      'Special bow + mini treat box',
      '3 cute cartoon-corner photos!',
    ],
  },
]

export const ADD_ONS = [
  { id: 'facial', label: 'Blueberry Facial', price: 299 },
  { id: 'deshed', label: 'Floof De-Shed', price: 399 },
  { id: 'chalk', label: 'Party Coat Chalk', price: 349 },
  { id: 'balm', label: 'Paw Balm Spa', price: 249 },
]

export function buildWhatsAppLink({ petName, petType, sizeLabel, packageName, addOnLabels = [], totalPrice, date }) {
  const lines = [
    `Hi ${SALON_INFO.name}! I'd love to book a fun grooming visit!`,
    petName ? `• Pet's Name: ${petName}` : null,
    `• Pet Type: ${petType === 'cat' ? 'Cat' : 'Dog'}`,
    `• Size / Coat: ${sizeLabel}`,
    `• Package: ${packageName}`,
    addOnLabels.length ? `• Extra Doodles/Add-ons: ${addOnLabels.join(', ')}` : null,
    totalPrice ? `• Estimated Total: ₹${totalPrice.toLocaleString('en-IN')}` : null,
    date ? `• Preferred Date: ${date}` : null,
    `Please confirm our slot! Woof & meow!`,
  ].filter(Boolean)

  return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
}

