// Adom Stores — sample catalogue (SAMPLE ONLY, not a real shop).
// African fashion only: Ankara dresses, Kente, smocks, fabrics, headwraps,
// men's wear and accessories. Prices in Ghana cedis (GH₵).
// Photos are real Pexels stock photos, each verified HTTP 200 (Dec 2026).
// No ratings or review counts anywhere in this shop — reviews are named
// customer quotes only, so nothing here invents a statistic.

export type Audience = 'women' | 'men' | 'unisex';
export type Stock = 'in' | 'low';
export type Badge = 'Bestseller' | 'New In' | null;

export interface Product {
  id: string;
  name: string;
  category: string; // Dresses | Kente | Smocks | Fabrics | Headwraps | Accessories | Men
  audience: Audience;
  designer: string; // named designer / maker behind the piece
  fabric: string;
  price: number; // GHS
  compareAt?: number; // was-price, when on sale
  unit: string;
  stock: Stock;
  badge: Badge;
  variants?: string[];
  variantLabel?: string;
  description: string;
  specs: [string, string][];
  photo: string;
  photo2?: string;
}

export const SHOP_NAME = 'Adom Stores';
export const SHOP_CITY = 'Accra';
export const SHOP_WHATSAPP = '233240000000'; // SAMPLE number
export const SHOP_WHATSAPP_DISPLAY = '+233 24 000 0000';
export const SHOP_ADDRESS = 'Osu, Accra (demo address)';
export const DEMO_EMAIL = 'demo@adomstores.com';
export const DEMO_PASSWORD = 'demo123';

const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const PHOTOS = {
  hero: px(20009925, 1600),
  lookbook: px(17273216, 1600),
  story: px(39296295, 1200),
} as const;

export const CATEGORY_PHOTOS: Record<string, string> = {
  Dresses: px(40114270, 800),
  Kente: px(31568651, 800),
  Smocks: px(36986335, 800),
  Fabrics: px(18367066, 800),
  Headwraps: px(8988046, 800),
  Accessories: px(38400983, 800),
};

export function formatGHS(n: number): string {
  return 'GH₵' + n.toLocaleString('en-GH');
}

export const PRODUCTS: Product[] = [
  {
    id: 'ankara-dress',
    name: 'Ankara Dress',
    category: 'Dresses',
    audience: 'women',
    designer: 'Ama Serwaa',
    fabric: 'Ankara',
    price: 280,
    unit: 'each',
    stock: 'in',
    badge: 'Bestseller',
    variants: ['S', 'M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'Fitted Ankara dress with puff sleeves and a flared skirt. Cotton wax print with a lined bodice, cut and sewn by hand in Osu. The dress for weddings, church and every day you want to look put together.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Fit', 'Fitted bodice, flared skirt'],
      ['Lining', 'Cotton lining in the bodice'],
      ['Care', 'Hand wash cold, dry in shade'],
      ['Made by', 'Ama Serwaa, Osu, Accra'],
    ],
    photo: px(18853801),
    photo2: px(30088729),
  },
  {
    id: 'kente-cloth',
    name: 'Kente Cloth — 6 Yards',
    category: 'Fabrics',
    audience: 'unisex',
    designer: 'Kofi Mensah',
    fabric: 'Kente',
    price: 650,
    unit: 'per 6 yards',
    stock: 'in',
    badge: null,
    variants: ['Gold / Red', 'Gold / Black', 'Blue / Gold'],
    variantLabel: 'Colourway',
    description:
      'Handwoven Kente cloth, 6 yards, woven on the loom in Bonwire. For weddings, graduations and special occasions — the cloth that says the day matters.',
    specs: [
      ['Length', '6 yards'],
      ['Weave', 'Handwoven, Bonwire'],
      ['Use', 'Wrapping, sewing, occasions'],
      ['Care', 'Dry clean only'],
      ['Made by', 'Kofi Mensah, Osu, Accra'],
    ],
    photo: px(32170440),
    photo2: px(18367066),
  },
  {
    id: 'kente-tote',
    name: 'Kente Tote',
    category: 'Accessories',
    audience: 'women',
    designer: 'Abena Osei',
    fabric: 'Kente',
    price: 320,
    unit: 'each',
    stock: 'in',
    badge: null,
    variants: ['Gold / Red', 'Blue / Gold', 'Green / Gold'],
    variantLabel: 'Colourway',
    description:
      'A roomy tote in Kente cloth with leather handles and an inside zip pocket. Fits a laptop, a change of shoes and the market run — the bag for every day.',
    specs: [
      ['Material', 'Kente cloth, leather handles'],
      ['Fits', '13" laptop'],
      ['Lining', 'Cotton twill'],
      ['Care', 'Spot clean'],
      ['Made by', 'Abena Osei, Accra'],
    ],
    photo: px(38400983),
    photo2: px(40114270),
  },
  {
    id: 'print-shirt',
    name: 'Ankara Print Shirt',
    category: 'Men',
    audience: 'men',
    designer: 'Kofi Mensah',
    fabric: 'Ankara',
    price: 180,
    unit: 'each',
    stock: 'in',
    badge: null,
    variants: ['M', 'L', 'XL', 'XXL'],
    variantLabel: 'Size',
    description:
      'Short-sleeve Ankara print shirt, relaxed fit, chest pocket. Cotton wax print — breathable in the heat, smart enough for the office and Friday wear.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Fit', 'Relaxed'],
      ['Care', 'Machine wash cold'],
      ['Made by', 'Kofi Mensah, Osu, Accra'],
    ],
    photo: px(33574456),
    photo2: px(13725724),
  },
  {
    id: 'beaded-necklace',
    name: 'Beaded Necklace',
    category: 'Accessories',
    audience: 'women',
    designer: 'Efua Asante',
    fabric: 'Glass beads',
    price: 95,
    unit: 'each',
    stock: 'in',
    badge: null,
    variants: ['Gold', 'Multi-colour', 'White'],
    variantLabel: 'Colour',
    description:
      'Handmade glass-bead necklace with matching earrings, made by Krobo bead makers. Light to wear, and the set that finishes any outfit.',
    specs: [
      ['Beads', 'Handmade glass, Krobo'],
      ['Includes', 'Necklace + earrings'],
      ['Length', 'Adjustable 40–48 cm'],
      ['Made by', 'Efua Asante, Accra'],
    ],
    photo: px(33709999),
    photo2: px(37486311),
  },
  {
    id: 'leather-sandals',
    name: 'Leather Sandals',
    category: 'Accessories',
    audience: 'women',
    designer: 'Abena Osei',
    fabric: 'Leather',
    price: 240,
    unit: 'per pair',
    stock: 'low',
    badge: null,
    variants: ['37', '38', '39', '40', '41', '42'],
    variantLabel: 'Size',
    description:
      'Leather sandals with a low block heel — steady on any road, smart for church, work and weddings. Only a few pairs left in each size.',
    specs: [
      ['Heel', 'Low block heel'],
      ['Upper', 'Leather'],
      ['Sizes', '37–42'],
      ['Care', 'Leather conditioner'],
      ['Made by', 'Abena Osei, Accra'],
    ],
    photo: px(18853893),
    photo2: px(18206793),
  },
  {
    id: 'smock',
    name: 'Smock',
    category: 'Smocks',
    audience: 'men',
    designer: 'Yaw Owusu',
    fabric: 'Smock cotton',
    price: 450,
    unit: 'each',
    stock: 'in',
    badge: 'New In',
    variants: ['M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'Handwoven northern smock with an embroidered chest panel. Light, breathable and built to last — the garment for Damba, weddings and every big day.',
    specs: [
      ['Weave', 'Handwoven cotton'],
      ['Detail', 'Embroidered chest panel'],
      ['Care', 'Hand wash cold'],
      ['Made by', 'Yaw Owusu, Tamale'],
    ],
    photo: px(36986335),
    photo2: px(31568651),
  },
  {
    id: 'ankara-fabric',
    name: 'Ankara Fabric — 6 Yards',
    category: 'Fabrics',
    audience: 'unisex',
    designer: 'Kofi Mensah',
    fabric: 'Ankara',
    price: 220,
    unit: 'per 6 yards',
    stock: 'in',
    badge: null,
    variants: ['Red / Gold', 'Blue / White', 'Green / Yellow'],
    variantLabel: 'Print',
    description:
      'Quality Ankara wax print, 6 yards — enough for a full dress or a two-piece. Colourfast, soft after the first wash, and the same print on both sides.',
    specs: [
      ['Length', '6 yards'],
      ['Fabric', '100% cotton wax print'],
      ['Use', 'Dresses, shirts, two-piece'],
      ['Care', 'Wash cold, dry in shade'],
      ['Made by', 'Kofi Mensah, Osu, Accra'],
    ],
    photo: px(18367066),
    photo2: px(17273210),
  },
  {
    id: 'kente-scarf',
    name: 'Kente Scarf',
    category: 'Accessories',
    audience: 'unisex',
    designer: 'Efua Asante',
    fabric: 'Kente',
    price: 150,
    unit: 'each',
    stock: 'in',
    badge: 'New In',
    variants: ['Gold / Red', 'Gold / Black', 'Blue / Gold'],
    variantLabel: 'Colourway',
    description:
      'A woven Kente scarf, light enough for every day and bold enough for occasions. Wear it over a dress, a shirt or a smock.',
    specs: [
      ['Size', '180 × 45 cm'],
      ['Weave', 'Handwoven Kente'],
      ['Care', 'Dry clean only'],
      ['Made by', 'Efua Asante, Accra'],
    ],
    photo: px(37486311),
    photo2: px(33709999),
  },
  {
    id: 'aso-oke-agbada',
    name: 'Aso-Oke Agbada',
    category: 'Men',
    audience: 'men',
    designer: 'Kwame Boateng',
    fabric: 'Aso-Oke',
    price: 520,
    unit: 'each',
    stock: 'in',
    badge: 'New In',
    variants: ['M', 'L', 'XL', 'XXL'],
    variantLabel: 'Size',
    description:
      'Three-piece agbada in handwoven Aso-Oke with gold embroidery — grand boubou, trousers and cap. Cut in Accra, made for the big day.',
    specs: [
      ['Fabric', 'Handwoven Aso-Oke, gold embroidery'],
      ['Includes', 'Boubou, trousers, cap'],
      ['Fit', 'Loose, grand cut'],
      ['Care', 'Dry clean only'],
      ['Made by', 'Kwame Boateng, Accra'],
    ],
    photo: px(13725724),
    photo2: px(33574456),
  },
  {
    id: 'headwrap',
    name: 'Headwrap',
    category: 'Headwraps',
    audience: 'women',
    designer: 'Efua Asante',
    fabric: 'Ankara',
    price: 85,
    unit: 'each',
    stock: 'in',
    badge: null,
    variants: ['Red / Gold', 'Blue / White', 'Green / Yellow'],
    variantLabel: 'Print',
    description:
      'Cotton Ankara headwrap in a bold print. Stiff enough to hold a tall wrap, soft enough to wear all day.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Size', '180 × 90 cm'],
      ['Care', 'Machine wash cold'],
      ['Made by', 'Efua Asante, Accra'],
    ],
    photo: px(17273215),
    photo2: px(8988046),
  },
  {
    id: 'beaded-bracelet',
    name: 'Beaded Bracelet',
    category: 'Accessories',
    audience: 'women',
    designer: 'Efua Asante',
    fabric: 'Glass beads',
    price: 60,
    unit: 'each',
    stock: 'in',
    badge: null,
    variants: ['Gold', 'Multi-colour', 'White'],
    variantLabel: 'Colour',
    description:
      'Handmade Krobo glass-bead bracelet. Stack it with the matching necklace, or wear one alone — the small detail that lifts a plain outfit.',
    specs: [
      ['Beads', 'Handmade glass, Krobo'],
      ['Size', 'One size, stretch fit'],
      ['Made by', 'Efua Asante, Accra'],
    ],
    photo: px(30088729),
    photo2: px(33709999),
  },
  {
    id: 'kente-clutch',
    name: 'Kente Clutch',
    category: 'Accessories',
    audience: 'women',
    designer: 'Abena Osei',
    fabric: 'Kente',
    price: 190,
    unit: 'each',
    stock: 'in',
    badge: null,
    variants: ['Gold / Red', 'Blue / Gold'],
    variantLabel: 'Colourway',
    description:
      'A neat Kente clutch with a gold clasp and a chain strap. Fits a phone, keys and lipstick — the bag for weddings and evenings out.',
    specs: [
      ['Material', 'Kente cloth, gold clasp'],
      ['Strap', 'Detachable chain'],
      ['Lining', 'Cotton twill'],
      ['Made by', 'Abena Osei, Accra'],
    ],
    photo: px(40114270),
    photo2: px(38400983),
  },
  {
    id: 'ankara-jumpsuit',
    name: 'Ankara Jumpsuit',
    category: 'Dresses',
    audience: 'women',
    designer: 'Ama Serwaa',
    fabric: 'Ankara',
    price: 310,
    unit: 'each',
    stock: 'in',
    badge: null,
    variants: ['S', 'M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'An Ankara jumpsuit with a tie waist and wide legs — one piece, done. Dress it up with heels or down with sandals.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Fit', 'Tie waist, wide leg'],
      ['Care', 'Hand wash cold'],
      ['Made by', 'Ama Serwaa, Osu, Accra'],
    ],
    photo: px(18206793),
    photo2: px(18853893),
  },
  {
    id: 'smock-jacket',
    name: 'Smock Jacket',
    category: 'Smocks',
    audience: 'men',
    designer: 'Yaw Owusu',
    fabric: 'Smock cotton',
    price: 380,
    unit: 'each',
    stock: 'in',
    badge: null,
    variants: ['M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'A short-sleeve smock jacket in handwoven cotton — the everyday smock, cut like a jacket. Light, cool and hard-wearing.',
    specs: [
      ['Weave', 'Handwoven cotton'],
      ['Fit', 'Relaxed'],
      ['Care', 'Hand wash cold'],
      ['Made by', 'Yaw Owusu, Tamale'],
    ],
    photo: px(39573705),
    photo2: px(36986335),
  },
  {
    id: 'print-maxi-dress',
    name: 'Print Maxi Dress',
    category: 'Dresses',
    audience: 'women',
    designer: 'Ama Serwaa',
    fabric: 'Ankara',
    price: 340,
    unit: 'each',
    stock: 'in',
    badge: null,
    variants: ['S', 'M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'A floor-length Ankara maxi dress with a fitted bodice and a full skirt that moves. The dress for weddings and graduations.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Fit', 'Fitted bodice, full skirt'],
      ['Length', 'Floor length'],
      ['Care', 'Hand wash cold, dry in shade'],
      ['Made by', 'Ama Serwaa, Osu, Accra'],
    ],
    photo: px(17273210),
    photo2: px(18367066),
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export const CATEGORIES = ['Dresses', 'Kente', 'Smocks', 'Fabrics', 'Headwraps', 'Accessories', 'Men'];
export const DESIGNERS = Array.from(new Set(PRODUCTS.map((p) => p.designer)));

export const STOCK_LABEL: Record<Stock, string> = {
  in: 'In stock',
  low: 'Only a few left',
};

export const FREE_ACCRA_OVER = 300;

export const DELIVERY_OPTIONS = [
  { id: 'accra', label: 'Accra — 1–2 days', detail: 'Delivered in Accra within 1–2 days', fee: 15 },
  { id: 'nationwide', label: 'Nationwide — 3–5 days', detail: 'Kumasi, Takoradi, Tema, Tamale & more', fee: 35 },
  { id: 'pickup', label: 'Pick up from the shop', detail: 'Osu, Accra — free, ready in 1 hour', fee: 0 },
] as const;

export const PAYMENT_OPTIONS = [
  { id: 'momo', label: 'MTN MoMo', detail: 'Pay with your MTN MoMo wallet' },
  { id: 'telecel', label: 'Telecel Cash', detail: 'Pay with your Telecel Cash wallet' },
  { id: 'card', label: 'Card', detail: 'Visa or Mastercard' },
] as const;

export const ORDER_STAGES = ['Received', 'Packed', 'Out for delivery', 'Delivered'] as const;

export const SIZE_GUIDE: { size: string; bust: string; waist: string; hips: string }[] = [
  { size: 'S', bust: '84 cm', waist: '68 cm', hips: '92 cm' },
  { size: 'M', bust: '90 cm', waist: '74 cm', hips: '98 cm' },
  { size: 'L', bust: '96 cm', waist: '80 cm', hips: '104 cm' },
  { size: 'XL', bust: '102 cm', waist: '86 cm', hips: '110 cm' },
  { size: 'XXL', bust: '108 cm', waist: '92 cm', hips: '116 cm' },
];

export interface Review {
  productId: string | null; // null = about the shop in general
  name: string;
  place: string;
  text: string;
}

export const REVIEWS: Review[] = [
  { productId: 'ankara-dress', name: 'Akosua M.', place: 'Accra', text: 'My Ankara dress fits perfectly. The fabric is even better in person.' },
  { productId: 'smock', name: 'Kwame D.', place: 'Kumasi', text: 'Ordered Monday, delivered Wednesday. The smock is beautifully made.' },
  { productId: 'ankara-dress', name: 'Abena O.', place: 'Tema', text: 'Easy exchange when the size was wrong. I will shop here again.' },
  { productId: 'kente-cloth', name: 'Kwabena O.', place: 'Accra', text: 'Real handwoven Kente, you can feel the difference. Bought it for my father’s 70th.' },
  { productId: 'print-shirt', name: 'Yaw D.', place: 'Accra', text: 'My Friday shirt now. Breathable, and the print has not faded after three washes.' },
  { productId: 'beaded-necklace', name: 'Ama K.', place: 'Accra', text: 'The beads are the real Krobo glass ones — light, and the colours are exactly as pictured.' },
];
