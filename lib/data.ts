// Sample catalogue data — Adom Stores, Accra (SAMPLE ONLY, not a real shop)
// African fashion only: Ankara dresses, Kente, smocks, fabrics, headwraps,
// men's wear and accessories. No construction materials anywhere in this shop.
export type Audience = 'women' | 'men' | 'unisex';
export type Stock = 'in' | 'low' | 'out';

export interface Product {
  id: string;
  name: string;
  category: string; // Dresses | Fabrics | Accessories | Men | Headwraps
  audience: Audience;
  creator: string; // named designer / maker behind the piece
  fabric: string; // Ankara | Kente | Aso-Oke | Smock cotton | Leather | Glass beads | Silk
  price: number; // GHS
  compareAt?: number; // was-price, when on sale
  unit: string;
  stock: Stock;
  isNew?: boolean;
  rating: number; // 0–5
  reviews: number;
  variants?: string[];
  variantLabel?: string;
  description: string;
  specs: [string, string][]; // Details + Fabric & Care
  tile: string; // CSS gradient fallback behind the photo while it loads
  tileWord: string;
  photo: string; // real Pexels photo URL (verified HTTP 200)
  photo2?: string; // second angle / detail, for hover swap + PDP gallery
}

export const SHOP_NAME = 'Adom Stores';
export const SHOP_CITY = 'Accra';
export const SHOP_WHATSAPP = '233240000000'; // SAMPLE number
export const SHOP_WHATSAPP_DISPLAY = '+233 24 000 0000';
export const SHOP_ADDRESS = 'Osu, Accra (demo address)';

const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const PHOTOS = {
  hero: px(10698019, 1600),
  market: px(38012587, 1200),
  lookbook: px(39883810, 1600),
  story: px(38012587, 1200),
} as const;

export function formatGHS(n: number): string {
  return 'GH₵' + n.toLocaleString('en-GH');
}

export const PRODUCTS: Product[] = [
  {
    id: 'ankara-midi-dress',
    name: 'Ankara Midi Dress',
    category: 'Dresses',
    audience: 'women',
    creator: 'Ama Serwaa',
    fabric: 'Ankara',
    price: 280,
    unit: 'each',
    stock: 'in',
    isNew: true,
    rating: 4.8,
    reviews: 46,
    variants: ['S', 'M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'Fitted Ankara midi dress with a flared skirt and short sleeves. Cotton wax print, lined bodice. Made in Accra — limited run, each size in small numbers.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Fit', 'Fitted bodice, flared skirt'],
      ['Lining', 'Cotton lining in the bodice'],
      ['Care', 'Hand wash cold, dry in shade'],
      ['Made by', 'Ama Serwaa, Osu, Accra'],
    ],
    tile: 'linear-gradient(135deg,#c53030,#97266d)',
    tileWord: 'DRESS',
    photo: px(32652524),
    photo2: px(38003156), // green Ankara dress + matching headwrap, full-length (verified HTTP 200)
  },
  {
    id: 'kente-cloth-6yd',
    name: 'Kente Cloth — 6 Yards',
    category: 'Fabrics',
    audience: 'unisex',
    creator: 'Bonwire Weavers',
    fabric: 'Kente',
    price: 650,
    unit: 'per 6 yards',
    stock: 'in',
    isNew: true,
    rating: 4.9,
    reviews: 31,
    variants: ['Gold / Red', 'Gold / Black', 'Blue / Gold'],
    variantLabel: 'Colourway',
    description:
      'Handwoven Kente cloth, 6 yards, from Bonwire weavers. For weddings, graduations and special occasions. Each piece is woven to order — allow 2 days.',
    specs: [
      ['Length', '6 yards'],
      ['Weave', 'Handwoven, Bonwire'],
      ['Use', 'Wrapping, sewing, occasions'],
      ['Care', 'Dry clean only'],
      ['Made by', 'Bonwire Weavers, Ashanti Region'],
    ],
    tile: 'linear-gradient(135deg,#d69e2e,#9c4221)',
    tileWord: 'KENTE',
    photo: px(36773397),
    photo2: px(37786275),
  },
  {
    id: 'leather-tote',
    name: 'Leather Tote Bag',
    category: 'Accessories',
    audience: 'women',
    creator: 'Abena Osei Leatherworks',
    fabric: 'Leather',
    price: 320,
    unit: 'each',
    stock: 'low',
    rating: 4.7,
    reviews: 28,
    variants: ['Tan', 'Black', 'Dark Brown'],
    variantLabel: 'Colour',
    description:
      'Full-grain leather tote with an inside zip pocket and a laptop sleeve. Fits a 13" laptop, fits a market run — the bag for every day.',
    specs: [
      ['Material', 'Full-grain leather'],
      ['Fits', '13" laptop'],
      ['Lining', 'Cotton twill'],
      ['Care', 'Leather conditioner'],
      ['Made by', 'Abena Osei Leatherworks, Accra'],
    ],
    tile: 'linear-gradient(135deg,#744210,#553c1f)',
    tileWord: 'TOTE',
    photo: px(29359860),
  },
  {
    id: 'african-print-shirt',
    name: "Men's African Print Shirt",
    category: 'Men',
    audience: 'men',
    creator: 'Kofi Mensah',
    fabric: 'Ankara',
    price: 180,
    unit: 'each',
    stock: 'in',
    rating: 4.6,
    reviews: 52,
    variants: ['M', 'L', 'XL', 'XXL'],
    variantLabel: 'Size',
    description:
      'Short-sleeve African print shirt, relaxed fit, chest pocket. Cotton wax print — breathable in the heat, smart enough for the office and Friday wear.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Fit', 'Relaxed'],
      ['Care', 'Machine wash cold'],
      ['Made by', 'Kofi Mensah, Osu, Accra'],
    ],
    tile: 'linear-gradient(135deg,#2b6cb0,#2c5282)',
    tileWord: 'SHIRT',
    photo: px(34612319),
    photo2: px(29625970),
  },
  {
    id: 'beaded-necklace-set',
    name: 'Beaded Necklace Set',
    category: 'Accessories',
    audience: 'women',
    creator: 'Krobo Bead Makers',
    fabric: 'Glass beads',
    price: 95,
    unit: 'per set',
    stock: 'in',
    isNew: true,
    rating: 4.9,
    reviews: 19,
    variants: ['Gold', 'Multi-colour', 'White'],
    variantLabel: 'Colour',
    description:
      'Handmade glass-bead necklace with matching earrings. Made by Krobo bead makers. Light to wear, and the set that finishes any outfit.',
    specs: [
      ['Beads', 'Handmade glass, Krobo'],
      ['Includes', 'Necklace + earrings'],
      ['Length', 'Adjustable 40–48 cm'],
      ['Made by', 'Krobo Bead Makers, Eastern Region'],
    ],
    tile: 'linear-gradient(135deg,#b7791f,#975a16)',
    tileWord: 'BEADS',
    photo: px(7862219),
    photo2: px(41057722),
  },
  {
    id: 'block-heel-sandals',
    name: 'Block Heel Sandals',
    category: 'Accessories',
    audience: 'women',
    creator: "Efua's Footwear",
    fabric: 'Leather',
    price: 240,
    compareAt: 300,
    unit: 'per pair',
    stock: 'out',
    rating: 4.7,
    reviews: 22,
    variants: ['37', '38', '39', '40', '41', '42'],
    variantLabel: 'Size',
    description:
      'Leather block-heel sandals, 5cm heel — steady on any road, smart for church, work and weddings. Currently out of stock — join the waitlist and we will message you first when they return.',
    specs: [
      ['Heel', '5 cm block heel'],
      ['Upper', 'Leather'],
      ['Sizes', '37–42'],
      ['Care', 'Leather conditioner'],
      ['Made by', "Efua's Footwear, Accra"],
    ],
    tile: 'linear-gradient(135deg,#97266d,#702459)',
    tileWord: 'HEELS',
    photo: px(36581192),
  },
  {
    id: 'smock-fugu',
    name: 'Smock (Fugu)',
    category: 'Men',
    audience: 'men',
    creator: 'Alhassan Idrisu',
    fabric: 'Smock cotton',
    price: 450,
    unit: 'each',
    stock: 'in',
    rating: 4.9,
    reviews: 37,
    variants: ['M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'Handwoven northern smock with embroidered chest panel. Light, breathable and built to last — the garment for Damba, weddings and every big day.',
    specs: [
      ['Weave', 'Handwoven cotton'],
      ['Detail', 'Embroidered chest panel'],
      ['Care', 'Hand wash cold'],
      ['Made by', 'Alhassan Idrisu, Tamale'],
    ],
    tile: 'linear-gradient(135deg,#2f855a,#276749)',
    tileWord: 'SMOCK',
    photo: px(9310866),
    photo2: px(39634272),
  },
  {
    id: 'ankara-fabric-6yd',
    name: 'Ankara Fabric — 6 Yards',
    category: 'Fabrics',
    audience: 'unisex',
    creator: 'Kofi Mensah',
    fabric: 'Ankara',
    price: 220,
    unit: 'per 6 yards',
    stock: 'in',
    rating: 4.8,
    reviews: 41,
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
    tile: 'linear-gradient(135deg,#c53030,#9b2c2c)',
    tileWord: 'ANKARA',
    photo: px(18478161),
  },
  {
    id: 'ankara-wrap-dress',
    name: 'Ankara Wrap Dress — Red/Gold',
    category: 'Dresses',
    audience: 'women',
    creator: 'Ama Serwaa',
    fabric: 'Ankara',
    price: 295,
    unit: 'each',
    stock: 'in',
    isNew: true,
    rating: 4.8,
    reviews: 12,
    variants: ['S', 'M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'Tie-waist Ankara wrap dress in a red and gold wax print. Fits every body — tie it to your shape. Knee length, short sleeves, side pockets.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Fit', 'Wrap, adjustable tie waist'],
      ['Length', 'Knee length'],
      ['Care', 'Hand wash cold'],
      ['Made by', 'Ama Serwaa, Osu, Accra'],
    ],
    tile: 'linear-gradient(135deg,#9b2c2c,#742a2a)',
    tileWord: 'WRAP',
    photo: px(17273203),
  },
  {
    id: 'ankara-maxi-gown',
    name: 'Ankara Maxi Gown — Blue/White',
    category: 'Dresses',
    audience: 'women',
    creator: 'Adwoa Asante',
    fabric: 'Ankara',
    price: 340,
    unit: 'each',
    stock: 'in',
    isNew: true,
    rating: 4.9,
    reviews: 9,
    variants: ['S', 'M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'Floor-length Ankara maxi gown in blue and white, with a fitted bodice and a full skirt that moves. The dress for weddings and graduations.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Fit', 'Fitted bodice, full skirt'],
      ['Length', 'Floor length'],
      ['Care', 'Hand wash cold, dry in shade'],
      ['Made by', 'Adwoa Asante, Accra'],
    ],
    tile: 'linear-gradient(135deg,#2b6cb0,#2c5282)',
    tileWord: 'GOWN',
    photo: px(41057743),
  },
  {
    id: 'kente-stole',
    name: 'Kente Stole — Gold/Black',
    category: 'Fabrics',
    audience: 'unisex',
    creator: 'Bonwire Weavers',
    fabric: 'Kente',
    price: 380,
    unit: 'each',
    stock: 'in',
    rating: 4.8,
    reviews: 15,
    variants: ['Gold / Black', 'Gold / Red', 'Blue / Gold'],
    variantLabel: 'Colourway',
    description:
      'Handwoven Kente stole, ready to wear over a dress or suit. Woven on the loom in Bonwire — the same cloth, in a size you can wear every day.',
    specs: [
      ['Size', '180 × 45 cm'],
      ['Weave', 'Handwoven, Bonwire'],
      ['Use', 'Occasions, church, graduations'],
      ['Care', 'Dry clean only'],
      ['Made by', 'Bonwire Weavers, Ashanti Region'],
    ],
    tile: 'linear-gradient(135deg,#975a16,#744210)',
    tileWord: 'STOLE',
    photo: px(11403825),
  },
  {
    id: 'silk-headwrap',
    name: 'Silk Headwrap — Gold Print',
    category: 'Headwraps',
    audience: 'women',
    creator: 'Efua Asante',
    fabric: 'Silk',
    price: 120,
    unit: 'each',
    stock: 'in',
    rating: 4.7,
    reviews: 26,
    variants: ['Gold Print', 'Teal Print', 'Burgundy'],
    variantLabel: 'Print',
    description:
      'Soft silk headwrap in a gold print, pre-tied look with a full knot. Holds all day, gentle on hair, and ready in one minute.',
    specs: [
      ['Fabric', 'Silk blend'],
      ['Size', '180 × 90 cm'],
      ['Style', 'Pre-tied knot, adjustable'],
      ['Care', 'Hand wash cold'],
      ['Made by', 'Efua Asante, Accra'],
    ],
    tile: 'linear-gradient(135deg,#d69e2e,#b7791f)',
    tileWord: 'WRAP',
    photo: px(20145326),
  },
  {
    id: 'ankara-headwrap',
    name: 'Ankara Headwrap — Red/Gold',
    category: 'Headwraps',
    audience: 'women',
    creator: 'Efua Asante',
    fabric: 'Ankara',
    price: 85,
    unit: 'each',
    stock: 'in',
    rating: 4.6,
    reviews: 33,
    variants: ['Red / Gold', 'Blue / White', 'Green / Yellow'],
    variantLabel: 'Print',
    description:
      'Cotton Ankara headwrap in a red and gold print. Stiff enough to hold a tall wrap, soft enough to wear all day.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Size', '180 × 90 cm'],
      ['Care', 'Machine wash cold'],
      ['Made by', 'Efua Asante, Accra'],
    ],
    tile: 'linear-gradient(135deg,#c53030,#9b2c2c)',
    tileWord: 'GELE',
    photo: px(34584329),
  },
  {
    id: 'mens-agbada',
    name: "Men's Agbada — Green Cotton",
    category: 'Men',
    audience: 'men',
    creator: 'Kwame Boateng',
    fabric: 'Cotton',
    price: 520,
    unit: 'each',
    stock: 'in',
    rating: 4.9,
    reviews: 18,
    variants: ['M', 'L', 'XL', 'XXL'],
    variantLabel: 'Size',
    description:
      'Three-piece agbada in deep green cotton with gold embroidery — grand boubou, trousers and cap. Cut in Accra, made for the big day.',
    specs: [
      ['Fabric', 'Cotton, gold embroidery'],
      ['Includes', 'Boubou, trousers, cap'],
      ['Fit', 'Loose, grand cut'],
      ['Care', 'Dry clean only'],
      ['Made by', 'Kwame Boateng, Accra'],
    ],
    tile: 'linear-gradient(135deg,#276749,#1c4532)',
    tileWord: 'AGBADA',
    photo: px(40624656), // FIXED v2: green agbada (man in green traditional agbada + cap); 39634272 is the Smock's photo2 only
  },
  {
    id: 'mens-short-smock',
    name: "Men's Short-Sleeve Smock",
    category: 'Men',
    audience: 'men',
    creator: 'Alhassan Idrisu',
    fabric: 'Smock cotton',
    price: 380,
    unit: 'each',
    stock: 'low',
    rating: 4.8,
    reviews: 14,
    variants: ['M', 'L', 'XL'],
    variantLabel: 'Size',
    description:
      'Short-sleeve northern smock, handwoven cotton with a plain chest panel. The everyday smock — light, cool and hard-wearing.',
    specs: [
      ['Weave', 'Handwoven cotton'],
      ['Fit', 'Relaxed'],
      ['Care', 'Hand wash cold'],
      ['Made by', 'Alhassan Idrisu, Tamale'],
    ],
    tile: 'linear-gradient(135deg,#2f855a,#276749)',
    tileWord: 'SMOCK',
    photo: px(36834295),
  },
  {
    id: 'mens-print-shirt-blue',
    name: "Men's Print Shirt — Blue Ankara",
    category: 'Men',
    audience: 'men',
    creator: 'Kofi Mensah',
    fabric: 'Ankara',
    price: 210,
    compareAt: 260,
    unit: 'each',
    stock: 'in',
    rating: 4.6,
    reviews: 24,
    variants: ['M', 'L', 'XL', 'XXL'],
    variantLabel: 'Size',
    description:
      'Long-sleeve blue Ankara print shirt with a button-down collar. Smart for the office, easy for the weekend. Now on sale.',
    specs: [
      ['Fabric', '100% cotton Ankara wax print'],
      ['Fit', 'Regular'],
      ['Care', 'Machine wash cold'],
      ['Made by', 'Kofi Mensah, Osu, Accra'],
    ],
    tile: 'linear-gradient(135deg,#2b6cb0,#2c5282)',
    tileWord: 'SHIRT',
    photo: px(16779591),
  },
  {
    id: 'mens-cotton-shirt-ochre',
    name: "Men's Cotton Shirt — Ochre",
    category: 'Men',
    audience: 'men',
    creator: 'Kwame Boateng',
    fabric: 'Cotton',
    price: 165,
    unit: 'each',
    stock: 'in',
    rating: 4.5,
    reviews: 17,
    variants: ['M', 'L', 'XL', 'XXL'],
    variantLabel: 'Size',
    description:
      'Plain ochre cotton shirt, short sleeves, chest pocket. The shirt that goes with everything — jeans, chinos, or under a smock.',
    specs: [
      ['Fabric', '100% cotton'],
      ['Fit', 'Regular'],
      ['Care', 'Machine wash cold'],
      ['Made by', 'Kwame Boateng, Accra'],
    ],
    tile: 'linear-gradient(135deg,#b7791f,#975a16)',
    tileWord: 'SHIRT',
    photo: px(18256393),
  },
  {
    id: 'beaded-bracelet-set',
    name: 'Beaded Bracelet Set — Krobo Glass',
    category: 'Accessories',
    audience: 'women',
    creator: 'Krobo Bead Makers',
    fabric: 'Glass beads',
    price: 65,
    unit: 'per set',
    stock: 'in',
    rating: 4.7,
    reviews: 21,
    variants: ['Gold', 'Multi-colour', 'White'],
    variantLabel: 'Colour',
    description:
      'Set of three handmade Krobo glass-bead bracelets. Stack them, or wear one — the small detail that lifts a plain outfit.',
    specs: [
      ['Beads', 'Handmade glass, Krobo'],
      ['Includes', '3 bracelets'],
      ['Size', 'One size, stretch fit'],
      ['Made by', 'Krobo Bead Makers, Eastern Region'],
    ],
    tile: 'linear-gradient(135deg,#b7791f,#975a16)',
    tileWord: 'BEADS',
    photo: px(41057722),
  },
  {
    id: 'mens-weekend-bag',
    name: "Men's Weekend Bag — Leather",
    category: 'Accessories',
    audience: 'men',
    creator: 'Abena Osei Leatherworks',
    fabric: 'Leather',
    price: 290,
    unit: 'each',
    stock: 'in',
    rating: 4.7,
    reviews: 11,
    variants: ['Tan', 'Black'],
    variantLabel: 'Colour',
    description:
      'Full-grain leather weekend bag with a shoulder strap and an inside zip pocket. Fits two days away — or a very full market run.',
    specs: [
      ['Material', 'Full-grain leather'],
      ['Size', '45 × 28 × 22 cm'],
      ['Lining', 'Cotton twill'],
      ['Care', 'Leather conditioner'],
      ['Made by', 'Abena Osei Leatherworks, Accra'],
    ],
    tile: 'linear-gradient(135deg,#744210,#553c1f)',
    tileWord: 'BAG',
    photo: px(27844486),
  },
  {
    id: 'aso-oke-fabric-4yd',
    name: 'Aso-Oke Fabric — Gold/Teal, 4 Yards',
    category: 'Fabrics',
    audience: 'unisex',
    creator: 'Adwoa Asante',
    fabric: 'Aso-Oke',
    price: 310,
    unit: 'per 4 yards',
    stock: 'in',
    isNew: true,
    rating: 4.8,
    reviews: 8,
    variants: ['Gold / Teal', 'Gold / Burgundy', 'Silver / Black'],
    variantLabel: 'Colourway',
    description:
      'Handwoven Aso-Oke, 4 yards, in gold and teal stripes. For agbada, gowns and head-ties — the cloth for the head table.',
    specs: [
      ['Length', '4 yards'],
      ['Weave', 'Handwoven Aso-Oke'],
      ['Use', 'Agbada, gowns, head-ties'],
      ['Care', 'Dry clean only'],
      ['Made by', 'Adwoa Asante, Accra'],
    ],
    tile: 'linear-gradient(135deg,#d69e2e,#276749)',
    tileWord: 'ASO-OKE',
    photo: px(31864835),
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export const FASHION_CATEGORIES = ['Dresses', 'Men', 'Fabrics', 'Headwraps', 'Accessories'];
export const FABRICS = ['Ankara', 'Kente', 'Aso-Oke', 'Smock cotton', 'Cotton', 'Leather', 'Glass beads', 'Silk'];
export const CREATORS = [...new Set(PRODUCTS.map((p) => p.creator))];

export const STOCK_LABEL: Record<Stock, string> = {
  in: 'In stock',
  low: 'Only a few left',
  out: 'Out of stock',
};

export const DELIVERY_OPTIONS = [
  { id: 'same-day', label: 'Same-day delivery — Accra', detail: 'Order before 2pm, delivered today', fee: 25 },
  { id: 'next-day', label: 'Next-day delivery — outside Accra', detail: 'Kumasi, Takoradi, Tema & more', fee: 45 },
  { id: 'pickup', label: 'Pick up from the shop', detail: 'Osu, Accra — free, ready in 1 hour', fee: 0 },
] as const;

export const PAYMENT_OPTIONS = [
  { id: 'momo', label: 'Pay with MoMo', detail: 'MTN / Vodafone / AirtelTigo — pay now' },
  { id: 'pod', label: 'Pay on delivery', detail: 'Cash or MoMo when your order arrives' },
  { id: 'store', label: 'Pay in store', detail: 'Pay when you pick up' },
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
  productId: string;
  name: string;
  rating: number;
  date: string;
  text: string;
}

export const REVIEWS: Review[] = [
  { productId: 'ankara-midi-dress', name: 'Akosua M.', rating: 5, date: 'Nov 2026', text: 'The dress fits exactly like the photo. Wore it to a wedding in Kumasi and got asked where it was from all day.' },
  { productId: 'ankara-midi-dress', name: 'Efua A.', rating: 5, date: 'Nov 2026', text: 'Ordered on Monday, delivered same day in Osu. The lining is proper — no see-through.' },
  { productId: 'kente-cloth-6yd', name: 'Kwabena O.', rating: 5, date: 'Oct 2026', text: 'Real handwoven Kente, you can feel the difference. Bought it for my father’s 70th.' },
  { productId: 'smock-fugu', name: 'Abdul R.', rating: 5, date: 'Nov 2026', text: 'Light and cool even in the afternoon sun. The embroidery is neat, not the printed kind.' },
  { productId: 'leather-tote', name: 'Adwoa S.', rating: 4, date: 'Nov 2026', text: 'Good leather, fits my laptop and lunch. The tan darkens nicely with use.' },
  { productId: 'african-print-shirt', name: 'Yaw D.', rating: 5, date: 'Dec 2026', text: 'My Friday shirt now. Breathable, and the print has not faded after three washes.' },
  { productId: 'beaded-necklace-set', name: 'Ama K.', rating: 5, date: 'Nov 2026', text: 'The beads are the real Krobo glass ones — light, and the colours are exactly as pictured.' },
  { productId: 'mens-agbada', name: 'Ibrahim S.', rating: 5, date: 'Dec 2026', text: 'Wore it for a naming ceremony. The embroidery and the fit are both first class.' },
];

export const PRESS_LOGOS = ['Afrikrea', 'Ghana Fashion Week', 'Accra Style Guide', 'The Ankara Edit', 'Made in Ghana'] as const;
