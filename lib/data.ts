// Sample catalogue data — Adom Stores, Accra (SAMPLE ONLY, not a real shop)
export type Dept = 'materials' | 'fashion';
export type Stock = 'in' | 'low' | 'out';

export interface Product {
  id: string;
  name: string;
  dept: Dept;
  category: string;
  price: number; // GHS
  unit: string; // per bag / per sheet / each
  stock: Stock;
  isNew?: boolean;
  variants?: string[];
  variantLabel?: string;
  description: string;
  specs: [string, string][];
  bulkQuote?: boolean; // building materials: trade pricing stays flexible
  tile: string; // CSS gradient fallback behind the photo while it loads
  tileWord: string; // big faded word on the tile
  photo: string; // real Pexels photo URL (verified HTTP 200)
}

export const SHOP_NAME = 'Adom Stores';
export const SHOP_CITY = 'Accra';
export const SHOP_WHATSAPP = '233240000000'; // SAMPLE number
export const SHOP_WHATSAPP_DISPLAY = '+233 24 000 0000';
export const SHOP_ADDRESS = 'Osu, Accra (demo address)';

export const PHOTOS = {
  hero: 'https://images.pexels.com/photos/36392318/pexels-photo-36392318.jpeg?auto=compress&cs=tinysrgb&w=1600',
  market: 'https://images.pexels.com/photos/13571548/pexels-photo-13571548.jpeg?auto=compress&cs=tinysrgb&w=1200',
} as const;

export function formatGHS(n: number): string {
  return 'GH₵' + n.toLocaleString('en-GH');
}

export const PRODUCTS: Product[] = [
  // ---- Building materials ----
  {
    id: 'cement-50kg',
    name: 'Cement — 50kg Bag',
    dept: 'materials',
    category: 'Cement & Blocks',
    price: 95,
    unit: 'per bag',
    stock: 'in',
    variants: ['1 bag', '10 bags', '50 bags', '100+ bags'],
    variantLabel: 'Quantity pack',
    description:
      'General-purpose Portland cement for blockwork, plastering and concrete. Fresh stock, stored dry under cover. Discounts apply on 50+ bags — request a bulk quote.',
    specs: [
      ['Weight', '50 kg'],
      ['Grade', '42.5R'],
      ['Use', 'Blockwork, plaster, concrete'],
      ['Storage', 'Keep dry, use within 3 months'],
    ],
    bulkQuote: true,
    tile: 'linear-gradient(135deg,#8a8f98,#5b6068)',
    tileWord: 'CEMENT',
    photo: 'https://images.pexels.com/photos/29817952/pexels-photo-29817952.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'iron-rods-12mm',
    name: 'Iron Rods 12mm',
    dept: 'materials',
    category: 'Roofing & Steel',
    price: 68,
    unit: 'per length',
    stock: 'in',
    variants: ['1 length', '10 lengths', '50 lengths'],
    variantLabel: 'Quantity',
    description:
      'High-tensile deformed steel bars, 12mm diameter, 12m length. For columns, beams and slabs. Cut to size on request for large orders.',
    specs: [
      ['Diameter', '12 mm'],
      ['Length', '12 m'],
      ['Grade', 'Fe 500'],
      ['Delivery', 'Flatbed available'],
    ],
    bulkQuote: true,
    tile: 'linear-gradient(135deg,#4a5568,#2d3748)',
    tileWord: 'STEEL',
    photo: 'https://images.pexels.com/photos/5623179/pexels-photo-5623179.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'roofing-aluzinc',
    name: 'Aluzinc Roofing Sheets',
    dept: 'materials',
    category: 'Roofing & Steel',
    price: 145,
    unit: 'per sheet',
    stock: 'in',
    variants: ['0.35 mm', '0.45 mm', '0.55 mm'],
    variantLabel: 'Thickness',
    description:
      'Aluzinc-coated roofing sheets, 3m length, in charcoal, red and green. Rust-resistant with a 10-year coating warranty. Free cutting to your measurements.',
    specs: [
      ['Length', '3 m (cut to size)'],
      ['Coating', 'Aluzinc AZ150'],
      ['Colours', 'Charcoal, Red, Green'],
      ['Warranty', '10 years coating'],
    ],
    bulkQuote: true,
    tile: 'linear-gradient(135deg,#2b6cb0,#2c5282)',
    tileWord: 'ROOF',
    photo: 'https://images.pexels.com/photos/904177/pexels-photo-904177.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'paint-emulsion-20l',
    name: 'Emulsion Paint — 20L',
    dept: 'materials',
    category: 'Paints & Finishing',
    price: 420,
    unit: 'per bucket',
    stock: 'low',
    variants: ['White', 'Cream', 'Light Grey', 'Magnolia'],
    variantLabel: 'Colour',
    description:
      'Smooth-matt emulsion for interior walls. Covers about 12m² per litre. Low odour, dries in 2 hours. Tinting available in-store for any shade.',
    specs: [
      ['Size', '20 litres'],
      ['Coverage', '≈ 240 m² per bucket'],
      ['Finish', 'Smooth matt'],
      ['Dry time', '2 hours'],
    ],
    bulkQuote: true,
    tile: 'linear-gradient(135deg,#d69e2e,#b7791f)',
    tileWord: 'PAINT',
    photo: 'https://images.pexels.com/photos/1887946/pexels-photo-1887946.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'tiles-porcelain-60',
    name: 'Porcelain Floor Tiles 60×60',
    dept: 'materials',
    category: 'Paints & Finishing',
    price: 310,
    unit: 'per box',
    stock: 'in',
    variants: ['Marble White', 'Grey Stone', 'Beige'],
    variantLabel: 'Finish',
    description:
      'Glazed porcelain floor tiles, 60×60cm, 4 pieces per box (1.44m²). Scratch and stain resistant — good for living rooms, shops and offices.',
    specs: [
      ['Size', '60 × 60 cm'],
      ['Per box', '4 pieces (1.44 m²)'],
      ['Finish', 'Glazed, polished'],
      ['Use', 'Floors, living areas'],
    ],
    bulkQuote: true,
    tile: 'linear-gradient(135deg,#718096,#4a5568)',
    tileWord: 'TILES',
    photo: 'https://images.pexels.com/photos/7232913/pexels-photo-7232913.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'blocks-6inch',
    name: 'Concrete Blocks 6"',
    dept: 'materials',
    category: 'Cement & Blocks',
    price: 12,
    unit: 'per piece',
    stock: 'in',
    variants: ['50 pieces', '200 pieces', '500 pieces'],
    variantLabel: 'Quantity',
    description:
      'Solid sandcrete blocks, 6 inch, machine-pressed and cured for 21 days. Delivered by truck — tell us the quantity and we confirm the delivery fee before you pay.',
    specs: [
      ['Size', '6 inch (450 × 225 × 150 mm)'],
      ['Curing', '21 days'],
      ['Minimum order', '50 pieces'],
      ['Delivery', 'Truck, fee confirmed upfront'],
    ],
    bulkQuote: true,
    tile: 'linear-gradient(135deg,#a0aec0,#718096)',
    tileWord: 'BLOCKS',
    photo: 'https://images.pexels.com/photos/25643330/pexels-photo-25643330.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'pvc-pipes-4inch',
    name: 'PVC Pipes 4"',
    dept: 'materials',
    category: 'Plumbing',
    price: 85,
    unit: 'per length',
    stock: 'out',
    variants: ['1 length', '10 lengths'],
    variantLabel: 'Quantity',
    description:
      'uPVC pressure pipes, 4 inch, 6m length, for drainage and water supply. Currently out of stock — join the waitlist and we will message you the day new stock lands.',
    specs: [
      ['Diameter', '4 inch'],
      ['Length', '6 m'],
      ['Rating', 'PN10'],
      ['Use', 'Drainage, water supply'],
    ],
    bulkQuote: true,
    tile: 'linear-gradient(135deg,#38a169,#276749)',
    tileWord: 'PIPES',
    photo: 'https://images.pexels.com/photos/1869493/pexels-photo-1869493.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'timber-2x4',
    name: 'Hardwood Timber 2×4',
    dept: 'materials',
    category: 'Timber',
    price: 55,
    unit: 'per piece',
    stock: 'in',
    variants: ['1 piece', '20 pieces', '100 pieces'],
    variantLabel: 'Quantity',
    description:
      'Seasoned hardwood, 2×4 inch, 12ft lengths. Straight, dry and ready for roofing and framing. Planing available in-store.',
    specs: [
      ['Size', '2 × 4 inch'],
      ['Length', '12 ft'],
      ['Wood', 'Seasoned hardwood'],
      ['Service', 'Cutting & planing in-store'],
    ],
    bulkQuote: true,
    tile: 'linear-gradient(135deg,#975a16,#744210)',
    tileWord: 'TIMBER',
    photo: 'https://images.pexels.com/photos/12278592/pexels-photo-12278592.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  // ---- Fashion ----
  {
    id: 'ankara-midi-dress',
    name: 'Ankara Midi Dress',
    dept: 'fashion',
    category: 'Dresses',
    price: 280,
    unit: 'each',
    stock: 'in',
    isNew: true,
    variants: ['S', 'M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'Fitted Ankara midi dress with a flared skirt and short sleeves. Cotton wax print, lined bodice. Made in Accra — limited run, each size in small numbers.',
    specs: [
      ['Fabric', '100% cotton wax print'],
      ['Fit', 'Fitted bodice, flared skirt'],
      ['Care', 'Hand wash cold'],
      ['Made in', 'Accra'],
    ],
    tile: 'linear-gradient(135deg,#c53030,#97266d)',
    tileWord: 'DRESS',
    photo: 'https://images.pexels.com/photos/32652524/pexels-photo-32652524.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'kente-cloth-6yd',
    name: 'Kente Cloth — 6 Yards',
    dept: 'fashion',
    category: 'Fabrics',
    price: 650,
    unit: 'per 6 yards',
    stock: 'in',
    isNew: true,
    variants: ['Gold / Red', 'Gold / Black', 'Blue / Gold'],
    variantLabel: 'Colourway',
    description:
      'Handwoven Kente cloth, 6 yards, from Bonwire weavers. For weddings, graduations and special occasions. Each piece is woven to order — allow 2 days.',
    specs: [
      ['Length', '6 yards'],
      ['Weave', 'Handwoven, Bonwire'],
      ['Use', 'Wrapping, sewing, occasions'],
      ['Lead time', '2 days'],
    ],
    tile: 'linear-gradient(135deg,#d69e2e,#9c4221)',
    tileWord: 'KENTE',
    photo: 'https://images.pexels.com/photos/36773397/pexels-photo-36773397.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'leather-tote',
    name: 'Leather Tote Bag',
    dept: 'fashion',
    category: 'Accessories',
    price: 320,
    unit: 'each',
    stock: 'low',
    variants: ['Tan', 'Black', 'Dark Brown'],
    variantLabel: 'Colour',
    description:
      'Full-grain leather tote with an inside zip pocket and a laptop sleeve. Fits a 13" laptop, fits a market run — the bag for every day.',
    specs: [
      ['Material', 'Full-grain leather'],
      ['Fits', '13" laptop'],
      ['Lining', 'Cotton twill'],
      ['Care', 'Leather conditioner'],
    ],
    tile: 'linear-gradient(135deg,#744210,#553c1f)',
    tileWord: 'TOTE',
    photo: 'https://images.pexels.com/photos/29359860/pexels-photo-29359860.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'african-print-shirt',
    name: "Men's African Print Shirt",
    dept: 'fashion',
    category: 'Dresses',
    price: 180,
    unit: 'each',
    stock: 'in',
    variants: ['M', 'L', 'XL', 'XXL'],
    variantLabel: 'Size',
    description:
      'Short-sleeve African print shirt, relaxed fit, chest pocket. Cotton wax print — breathable in the heat, smart enough for the office and Friday wear.',
    specs: [
      ['Fabric', '100% cotton wax print'],
      ['Fit', 'Relaxed'],
      ['Care', 'Machine wash cold'],
      ['Made in', 'Accra'],
    ],
    tile: 'linear-gradient(135deg,#2b6cb0,#2c5282)',
    tileWord: 'SHIRT',
    photo: 'https://images.pexels.com/photos/34612319/pexels-photo-34612319.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'beaded-necklace-set',
    name: 'Beaded Necklace Set',
    dept: 'fashion',
    category: 'Accessories',
    price: 95,
    unit: 'per set',
    stock: 'in',
    isNew: true,
    variants: ['Gold', 'Multi-colour', 'White'],
    variantLabel: 'Colour',
    description:
      'Handmade glass-bead necklace with matching earrings. Made by Krobo bead makers. Light to wear, and the set that finishes any outfit.',
    specs: [
      ['Beads', 'Handmade glass, Krobo'],
      ['Includes', 'Necklace + earrings'],
      ['Length', 'Adjustable 40–48 cm'],
      ['Made in', 'Krobo, Ghana'],
    ],
    tile: 'linear-gradient(135deg,#b7791f,#975a16)',
    tileWord: 'BEADS',
    photo: 'https://images.pexels.com/photos/7862219/pexels-photo-7862219.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'block-heel-sandals',
    name: 'Block Heel Sandals',
    dept: 'fashion',
    category: 'Accessories',
    price: 240,
    unit: 'per pair',
    stock: 'out',
    variants: ['37', '38', '39', '40', '41', '42'],
    variantLabel: 'Size',
    description:
      'Leather block-heel sandals, 5cm heel — steady on any road, smart for church, work and weddings. Currently out of stock — join the waitlist and we will message you first when they return.',
    specs: [
      ['Heel', '5 cm block heel'],
      ['Upper', 'Leather'],
      ['Sizes', '37–42'],
      ['Care', 'Leather conditioner'],
    ],
    tile: 'linear-gradient(135deg,#97266d,#702459)',
    tileWord: 'HEELS',
    photo: 'https://images.pexels.com/photos/36581192/pexels-photo-36581192.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'smock-fugu',
    name: 'Smock (Fugu)',
    dept: 'fashion',
    category: 'Dresses',
    price: 450,
    unit: 'each',
    stock: 'in',
    variants: ['M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'Handwoven northern smock with embroidered chest panel. Light, breathable and built to last — the garment for Damba, weddings and every big day.',
    specs: [
      ['Weave', 'Handwoven cotton'],
      ['Detail', 'Embroidered chest panel'],
      ['Care', 'Hand wash cold'],
      ['Made in', 'Tamale'],
    ],
    tile: 'linear-gradient(135deg,#2f855a,#276749)',
    tileWord: 'SMOCK',
    photo: 'https://images.pexels.com/photos/9310866/pexels-photo-9310866.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'ankara-fabric-6yd',
    name: 'Ankara Fabric — 6 Yards',
    dept: 'fashion',
    category: 'Fabrics',
    price: 220,
    unit: 'per 6 yards',
    stock: 'in',
    variants: ['Red / Gold', 'Blue / White', 'Green / Yellow'],
    variantLabel: 'Print',
    description:
      'Quality Ankara wax print, 6 yards — enough for a full dress or a two-piece. Colourfast, soft after the first wash, and the same print on both sides.',
    specs: [
      ['Length', '6 yards'],
      ['Fabric', '100% cotton wax print'],
      ['Use', 'Dresses, shirts, two-piece'],
      ['Care', 'Wash cold, dry in shade'],
    ],
    tile: 'linear-gradient(135deg,#c53030,#9b2c2c)',
    tileWord: 'ANKARA',
    photo: 'https://images.pexels.com/photos/18478161/pexels-photo-18478161.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export const MATERIAL_CATEGORIES = [
  'Cement & Blocks',
  'Roofing & Steel',
  'Paints & Finishing',
  'Plumbing',
  'Timber',
];
export const FASHION_CATEGORIES = ['Dresses', 'Fabrics', 'Accessories'];

export const STOCK_LABEL: Record<Stock, string> = {
  in: 'In stock',
  low: 'Only a few left',
  out: 'Out of stock',
};

export const DELIVERY_OPTIONS = [
  {
    id: 'same-day',
    label: 'Same-day delivery — Accra',
    detail: 'Order before 2pm, delivered today',
    fee: 25,
  },
  {
    id: 'next-day',
    label: 'Next-day delivery — outside Accra',
    detail: 'Kumasi, Takoradi, Tema & more',
    fee: 45,
  },
  {
    id: 'pickup',
    label: 'Pick up from the shop',
    detail: 'Osu, Accra — free, ready in 1 hour',
    fee: 0,
  },
] as const;

export const PAYMENT_OPTIONS = [
  { id: 'momo', label: 'Pay with MoMo', detail: 'MTN / Vodafone / AirtelTigo — pay now' },
  { id: 'pod', label: 'Pay on delivery', detail: 'Cash or MoMo when your order arrives' },
  { id: 'store', label: 'Pay in store', detail: 'Pay when you pick up' },
] as const;

export const ORDER_STAGES = [
  'Received',
  'Packed',
  'Out for delivery',
  'Delivered',
] as const;
