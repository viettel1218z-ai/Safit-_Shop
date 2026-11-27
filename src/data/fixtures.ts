/**
 * Stubbed storefront data.
 *
 * Everything the UI reads lives here so a later milestone can replace it with
 * the real `/api/*` endpoints (Netlify Server + Netlify Database). See PLAN.md.
 */

export type Category = 'mist' | 'deo' | 'balm' | 'wash' | 'gear'
export type Family = 'citrus' | 'woody' | 'green' | 'spice' | 'aquatic'

export interface ScentLayer {
  label: 'Top' | 'Heart' | 'Base'
  notes: string[]
  /** How long the layer is noticeable, in minutes after application. */
  window: string
}

export interface Ingredient {
  name: string
  inci: string
  role: string
  origin: string
}

export interface Product {
  slug: string
  name: string
  vn: string
  tagline: string
  category: Category
  family: Family
  price: number
  /** Ship weight in grams, packaged. Used by the weight calculator. */
  weight: number
  size: string
  image: string
  intensity: 1 | 2 | 3 | 4 | 5
  bestFor: string[]
  description: string
  layers: [ScentLayer, ScentLayer, ScentLayer]
  ingredients: Ingredient[]
  care: string[]
  badge?: string
}

export const CATEGORY_LABEL: Record<Category, string> = {
  mist: 'Body Mist',
  deo: 'Solid Deo',
  balm: 'Recovery Balm',
  wash: 'Body Wash',
  gear: 'Gear Spray',
}

export const FAMILY_LABEL: Record<Family, string> = {
  citrus: 'Citrus',
  woody: 'Woody',
  green: 'Green',
  spice: 'Spice',
  aquatic: 'Aquatic',
}

export const PRODUCTS: Product[] = [
  {
    slug: 'dawn-run',
    name: 'Dawn Run',
    vn: 'Chạy Sớm',
    tagline: 'Pomelo, lemongrass and a 5 a.m. breeze off the Saigon River.',
    category: 'mist',
    family: 'citrus',
    price: 420000,
    weight: 260,
    size: '100 ml',
    image: '/img/p-dawn-run.png',
    intensity: 2,
    bestFor: ['Running', 'Morning cardio', 'Office after gym'],
    description:
      'A bright, sweat-activated body mist built for early sessions. The citrus top bursts on contact, then settles into a clean green heart that stays polite in a packed lift.',
    layers: [
      { label: 'Top', notes: ['Pomelo peel', 'Lime zest', 'Pink pepper'], window: '0–20 min' },
      { label: 'Heart', notes: ['Lemongrass', 'Green tea', 'Neroli'], window: '20–120 min' },
      { label: 'Base', notes: ['White musk', 'Cedar', 'Sea salt'], window: '2–5 hrs' },
    ],
    ingredients: [
      { name: 'Pomelo peel oil', inci: 'Citrus Grandis Peel Oil', role: 'Top note, uplifting', origin: 'Bến Tre' },
      { name: 'Lemongrass distillate', inci: 'Cymbopogon Citratus Leaf Water', role: 'Heart, cooling', origin: 'Long An' },
      { name: 'Aloe juice', inci: 'Aloe Barbadensis Leaf Juice', role: 'Skin calm', origin: 'Ninh Thuận' },
      { name: 'Plant ethanol', inci: 'Alcohol Denat. (sugarcane)', role: 'Carrier, quick-dry', origin: 'Tây Ninh' },
      { name: 'Zinc ricinoleate', inci: 'Zinc Ricinoleate', role: 'Odour neutraliser', origin: '—' },
    ],
    care: [
      'Mist 2–3 times on chest and neck after toweling off.',
      'Store below 30°C, out of direct sun — citrus oils fade in heat.',
      'Best within 12 months of opening.',
      'Patch test if your skin is sensitive to citrus.',
    ],
    badge: 'Bestseller',
  },
  {
    slug: 'iron-room',
    name: 'Iron Room',
    vn: 'Phòng Sắt',
    tagline: 'Vetiver, black pepper and warm chalk for heavy days.',
    category: 'deo',
    family: 'woody',
    price: 290000,
    weight: 140,
    size: '75 g',
    image: '/img/p-iron-room.png',
    intensity: 4,
    bestFor: ['Strength training', 'CrossFit', 'Long sessions'],
    description:
      'Aluminium-free solid deodorant with arrowroot and Vietnamese vetiver. Glides on dry, holds up through a full lifting block, and dries down smoky and grounded.',
    layers: [
      { label: 'Top', notes: ['Black pepper', 'Cardamom'], window: '0–30 min' },
      { label: 'Heart', notes: ['Vetiver', 'Clary sage', 'Leather accord'], window: '30 min–3 hrs' },
      { label: 'Base', notes: ['Agarwood', 'Tonka', 'Mineral chalk'], window: '3–8 hrs' },
    ],
    ingredients: [
      { name: 'Vetiver root oil', inci: 'Vetiveria Zizanoides Root Oil', role: 'Heart & base', origin: 'Quảng Ngãi' },
      { name: 'Arrowroot powder', inci: 'Maranta Arundinacea Root Powder', role: 'Moisture absorb', origin: 'Hòa Bình' },
      { name: 'Coconut oil', inci: 'Cocos Nucifera Oil', role: 'Glide, skin feel', origin: 'Bến Tre' },
      { name: 'Candelilla wax', inci: 'Euphorbia Cerifera Wax', role: 'Structure', origin: 'Imported' },
      { name: 'Magnesium hydroxide', inci: 'Magnesium Hydroxide', role: 'Odour control', origin: '—' },
    ],
    care: [
      'Apply 2–3 swipes to clean, dry underarms.',
      'Warm the stick against skin for a second for smoother glide.',
      'Cap tightly — keep out of hot cars and gym bags left in the sun.',
      'Free of aluminium, baking soda and synthetic dyes.',
    ],
    badge: 'New',
  },
  {
    slug: 'monsoon-court',
    name: 'Monsoon Court',
    vn: 'Sân Mưa',
    tagline: 'Wet green tea and petrichor, for the court in rainy season.',
    category: 'mist',
    family: 'green',
    price: 450000,
    weight: 260,
    size: '100 ml',
    image: '/img/p-monsoon-court.png',
    intensity: 3,
    bestFor: ['Badminton', 'Pickleball', 'Football'],
    description:
      'A humid-weather mist that leans into the rain instead of fighting it. Crushed tea leaf and fig give a fresh, mossy trail that reads clean even at 90% humidity.',
    layers: [
      { label: 'Top', notes: ['Petrichor accord', 'Bergamot'], window: '0–20 min' },
      { label: 'Heart', notes: ['Thái Nguyên green tea', 'Fig leaf', 'Basil'], window: '20 min–2 hrs' },
      { label: 'Base', notes: ['Oakmoss', 'Ambrette', 'Wet stone'], window: '2–6 hrs' },
    ],
    ingredients: [
      { name: 'Green tea extract', inci: 'Camellia Sinensis Leaf Extract', role: 'Heart, antioxidant', origin: 'Thái Nguyên' },
      { name: 'Fig leaf absolute', inci: 'Ficus Carica Leaf Extract', role: 'Heart, green', origin: 'Imported' },
      { name: 'Witch hazel', inci: 'Hamamelis Virginiana Water', role: 'Tone, refresh', origin: 'Imported' },
      { name: 'Plant ethanol', inci: 'Alcohol Denat. (sugarcane)', role: 'Carrier', origin: 'Tây Ninh' },
    ],
    care: [
      'Mist onto pulse points and the back of the neck.',
      'Re-apply at half time — it is designed to layer.',
      'Keep upright; the atomiser seals best that way.',
    ],
  },
  {
    slug: 'recovery-balm',
    name: 'Ritual Recovery',
    vn: 'Dầu Hồi Phục',
    tagline: 'Mint, cinnamon and cajeput — a warm balm for tired legs.',
    category: 'balm',
    family: 'spice',
    price: 320000,
    weight: 120,
    size: '50 g',
    image: '/img/p-recovery-balm.png',
    intensity: 5,
    bestFor: ['Post-run', 'Leg day', 'Massage'],
    description:
      'Inspired by the dầu gió your grandmother kept in her handbag, rebuilt as a slow-melting balm. Cooling on contact, warming as you work it in.',
    layers: [
      { label: 'Top', notes: ['Peppermint', 'Camphor'], window: '0–15 min' },
      { label: 'Heart', notes: ['Cajeput', 'Cinnamon bark', 'Clove'], window: '15–90 min' },
      { label: 'Base', notes: ['Benzoin', 'Shea'], window: '1–4 hrs' },
    ],
    ingredients: [
      { name: 'Cajeput oil', inci: 'Melaleuca Leucadendron Oil', role: 'Warming', origin: 'Cà Mau' },
      { name: 'Peppermint oil', inci: 'Mentha Piperita Oil', role: 'Cooling', origin: 'Lâm Đồng' },
      { name: 'Cinnamon bark oil', inci: 'Cinnamomum Cassia Bark Oil', role: 'Warming heart', origin: 'Yên Bái' },
      { name: 'Shea butter', inci: 'Butyrospermum Parkii Butter', role: 'Base, glide', origin: 'Imported' },
      { name: 'Beeswax', inci: 'Cera Alba', role: 'Structure', origin: 'Đắk Lắk' },
    ],
    care: [
      'Massage a pea-sized amount into calves, quads or shoulders.',
      'Wash hands after use; avoid eyes and broken skin.',
      'Not for use under 6 years or during pregnancy without advice.',
      'Will soften above 32°C — that is normal, it re-sets when cool.',
    ],
    badge: 'PT pick',
  },
  {
    slug: 'mekong-swim',
    name: 'Mekong Swim',
    vn: 'Bơi Sông',
    tagline: 'Lotus, sea salt and soft rice water to wash off the pool.',
    category: 'wash',
    family: 'aquatic',
    price: 360000,
    weight: 480,
    size: '300 ml',
    image: '/img/p-mekong-swim.png',
    intensity: 2,
    bestFor: ['Swimming', 'Hot yoga', 'Daily shower'],
    description:
      'A low-foam after-swim wash that lifts chlorine and leaves a soft lotus skin scent. Fermented rice water keeps skin from tightening up between sessions.',
    layers: [
      { label: 'Top', notes: ['Sea salt', 'Cucumber'], window: '0–10 min' },
      { label: 'Heart', notes: ['Lotus', 'Water lily'], window: '10–60 min' },
      { label: 'Base', notes: ['Rice musk', 'Driftwood'], window: '1–3 hrs' },
    ],
    ingredients: [
      { name: 'Fermented rice water', inci: 'Oryza Sativa Ferment Filtrate', role: 'Skin soften', origin: 'Đồng Tháp' },
      { name: 'Lotus extract', inci: 'Nelumbo Nucifera Flower Extract', role: 'Heart scent', origin: 'Đồng Tháp' },
      { name: 'Coco glucoside', inci: 'Coco-Glucoside', role: 'Gentle cleanser', origin: '—' },
      { name: 'Vitamin C', inci: 'Sodium Ascorbate', role: 'Neutralises chlorine', origin: '—' },
    ],
    care: [
      'Lather on wet skin straight after the pool, rinse well.',
      'Works as a shampoo for short hair.',
      'Recyclable PET — rinse and return empties to partner clubs.',
    ],
  },
  {
    slug: 'gear-spray',
    name: 'Locker Reset',
    vn: 'Xịt Đồ Tập',
    tagline: 'Eucalyptus and tea tree for gloves, shoes and gym bags.',
    category: 'gear',
    family: 'green',
    price: 240000,
    weight: 300,
    size: '150 ml',
    image: '/img/p-gear-spray.png',
    intensity: 3,
    bestFor: ['Boxing gloves', 'Shoes', 'Yoga mats'],
    description:
      'A fabric- and leather-safe refresher that breaks down odour instead of masking it. Eucalyptus top, then nothing — gear just smells like gear again.',
    layers: [
      { label: 'Top', notes: ['Eucalyptus', 'Spearmint'], window: '0–10 min' },
      { label: 'Heart', notes: ['Tea tree', 'Rosemary'], window: '10–60 min' },
      { label: 'Base', notes: ['Clean cotton'], window: '1–2 hrs' },
    ],
    ingredients: [
      { name: 'Eucalyptus oil', inci: 'Eucalyptus Globulus Leaf Oil', role: 'Top, fresh', origin: 'Imported' },
      { name: 'Tea tree oil', inci: 'Melaleuca Alternifolia Leaf Oil', role: 'Anti-odour', origin: 'Imported' },
      { name: 'Enzyme blend', inci: 'Protease, Lipase', role: 'Breaks down sweat', origin: '—' },
      { name: 'Purified water', inci: 'Aqua', role: 'Carrier', origin: '—' },
    ],
    care: [
      'Spray inside gloves and shoes from 15 cm, air dry open.',
      'Spot-test on suede and coloured leather first.',
      'Not for skin use.',
    ],
  },
]

/* ---------- Mix & Match ---------- */

export interface BoxSize {
  id: 'trio' | 'quint'
  name: string
  slots: number
  price: number
  /** Packaged weight in grams for the full box. */
  weight: number
}

export const BOX_SIZES: BoxSize[] = [
  { id: 'trio', name: 'Trio Box', slots: 3, price: 390000, weight: 220 },
  { id: 'quint', name: 'Training Week Box', slots: 5, price: 590000, weight: 340 },
]

/* ---------- Subscriptions ---------- */

export interface Plan {
  id: string
  name: string
  cadence: string
  price: number
  weight: number
  includes: string[]
  perk: string
  featured?: boolean
}

export const SUBSCRIBE_DISCOUNT = 0.15

export const PLANS: Plan[] = [
  {
    id: 'warmup',
    name: 'Warm-up',
    cadence: 'Every 60 days',
    price: 590000,
    weight: 420,
    includes: ['1 Body Mist (100 ml)', '1 Solid Deo (75 g)'],
    perk: 'Swap scents any time before the box ships',
  },
  {
    id: 'training-block',
    name: 'Training Block',
    cadence: 'Every 30 days',
    price: 890000,
    weight: 760,
    includes: ['1 Body Mist', '1 Solid Deo', '1 Recovery Balm', '1 rotating mini'],
    perk: 'Free GHN shipping + first access to seasonal blends',
    featured: true,
  },
  {
    id: 'locker-room',
    name: 'Locker Room',
    cadence: 'Every 30 days · for clubs',
    price: 2490000,
    weight: 2600,
    includes: ['4 Body Wash refills (1 L)', '3 Gear Spray', 'Wall dispenser on first box'],
    perk: 'Invoice billing (VAT) and a club partner code',
  },
]

/* ---------- PT & Club partners ---------- */

export interface Partner {
  code: string
  name: string
  type: 'pt' | 'club'
  location: string
  discount: number
  commission: number
  stats: { orders: number; members: number; revenue: number; payout: number }
  recent: { id: string; date: string; total: number; status: 'Paid' | 'Pending' | 'Shipped' }[]
}

export const PARTNERS: Partner[] = [
  {
    code: 'COACHMINH',
    name: 'Coach Minh Trần',
    type: 'pt',
    location: 'Sweat Lab, Quận 1',
    discount: 0.1,
    commission: 0.12,
    stats: { orders: 48, members: 31, revenue: 19840000, payout: 2380800 },
    recent: [
      { id: 'NH-24118', date: '25 Nov', total: 712000, status: 'Shipped' },
      { id: 'NH-24097', date: '23 Nov', total: 390000, status: 'Paid' },
      { id: 'NH-24051', date: '19 Nov', total: 1180000, status: 'Shipped' },
    ],
  },
  {
    code: 'IRONHANOI',
    name: 'Iron District Club',
    type: 'club',
    location: 'Tây Hồ, Hà Nội',
    discount: 0.15,
    commission: 0.1,
    stats: { orders: 132, members: 210, revenue: 61200000, payout: 6120000 },
    recent: [
      { id: 'NH-24120', date: '26 Nov', total: 2490000, status: 'Pending' },
      { id: 'NH-24109', date: '24 Nov', total: 590000, status: 'Shipped' },
      { id: 'NH-24088', date: '22 Nov', total: 860000, status: 'Shipped' },
    ],
  },
  {
    code: 'LINHYOGA',
    name: 'Linh Phạm · Yoga & Mobility',
    type: 'pt',
    location: 'Sơn Trà, Đà Nẵng',
    discount: 0.1,
    commission: 0.12,
    stats: { orders: 22, members: 17, revenue: 8420000, payout: 1010400 },
    recent: [
      { id: 'NH-24112', date: '25 Nov', total: 360000, status: 'Paid' },
      { id: 'NH-24070', date: '20 Nov', total: 780000, status: 'Shipped' },
    ],
  },
]

/* ---------- Shipping ---------- */

export type Region = 'south' | 'central' | 'north'

export interface Province {
  id: string
  name: string
  region: Region
  districts: string[]
}

/** Warehouse is in Hồ Chí Minh City. */
export const ORIGIN_PROVINCE = 'hcm'

export const PROVINCES: Province[] = [
  { id: 'hcm', name: 'TP. Hồ Chí Minh', region: 'south', districts: ['Quận 1', 'Quận 3', 'Quận 7', 'Bình Thạnh', 'Phú Nhuận', 'Thủ Đức'] },
  { id: 'hn', name: 'Hà Nội', region: 'north', districts: ['Hoàn Kiếm', 'Ba Đình', 'Tây Hồ', 'Cầu Giấy', 'Đống Đa', 'Long Biên'] },
  { id: 'dn', name: 'Đà Nẵng', region: 'central', districts: ['Hải Châu', 'Sơn Trà', 'Ngũ Hành Sơn', 'Thanh Khê'] },
  { id: 'hp', name: 'Hải Phòng', region: 'north', districts: ['Lê Chân', 'Ngô Quyền', 'Hồng Bàng'] },
  { id: 'ct', name: 'Cần Thơ', region: 'south', districts: ['Ninh Kiều', 'Cái Răng', 'Bình Thủy'] },
  { id: 'bd', name: 'Bình Dương', region: 'south', districts: ['Thủ Dầu Một', 'Dĩ An', 'Thuận An'] },
  { id: 'kh', name: 'Khánh Hòa', region: 'central', districts: ['Nha Trang', 'Cam Ranh'] },
  { id: 'hue', name: 'Thừa Thiên Huế', region: 'central', districts: ['TP. Huế', 'Hương Thủy'] },
  { id: 'ld', name: 'Lâm Đồng', region: 'south', districts: ['Đà Lạt', 'Bảo Lộc'] },
  { id: 'qn', name: 'Quảng Ninh', region: 'north', districts: ['Hạ Long', 'Cẩm Phả'] },
]

export type Carrier = 'ghn' | 'vtp'

export interface CarrierRate {
  name: string
  service: string
  /** Base fee for the first 500 g by zone. */
  base: Record<'intra' | 'region' | 'national', number>
  /** Fee per additional 500 g step. */
  step: number
  /** Delivery estimate in days by zone. */
  eta: Record<'intra' | 'region' | 'national', string>
  /** Volumetric divisor (cm³ per kg). */
  divisor: number
}

export const CARRIERS: Record<Carrier, CarrierRate> = {
  ghn: {
    name: 'Giao Hàng Nhanh',
    service: 'GHN Chuẩn',
    base: { intra: 22000, region: 30000, national: 38000 },
    step: 5000,
    eta: { intra: 'Same / next day', region: '1–2 days', national: '3–4 days' },
    divisor: 5000,
  },
  vtp: {
    name: 'Viettel Post',
    service: 'VTP Nhanh',
    base: { intra: 20000, region: 32000, national: 35000 },
    step: 6000,
    eta: { intra: '1 day', region: '2–3 days', national: '3–5 days' },
    divisor: 6000,
  },
}

/** Orders above this subtotal ship free with GHN. */
export const FREE_SHIP_THRESHOLD = 800000

/* ---------- Payments ---------- */

/** Demo beneficiary used to build the VietQR payload. Replace with real account in Milestone 3. */
export const PAYEE = {
  bankBin: '970436',
  bankName: 'Vietcombank',
  account: '0071000123456',
  accountName: 'CONG TY TNHH NHIP LAB',
  }
