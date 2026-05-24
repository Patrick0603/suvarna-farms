export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  weight: string;
  price: number;
  image: string;
  curcumin: string;
  origin: string;
  badges: string[];
  stock: number;
  notes: string[];
};

export const products: Product[] = [
  {
    id: 'p-001',
    slug: 'stone-ground-powder',
    name: 'Stone-Ground Turmeric Powder',
    tagline: 'Slow milled. Sun-cured. Unadulterated.',
    description:
      'Our signature kitchen turmeric — slow stone-ground from rhizomes harvested on our family farm. Vivid color, warm aroma, zero fillers.',
    longDescription:
      'Hand-harvested in late winter, washed in spring water, sun-cured for 14 days and then slow milled on traditional stone wheels to preserve the volatile oils that give turmeric its character. We never blend, bleach, or add anti-caking agents.',
    weight: '250g',
    price: 349,
    image: '/images/product-powder.jpg',
    curcumin: '3.2% curcumin',
    origin: 'Erode, Tamil Nadu',
    badges: ['Stone Ground', 'Sun Cured', 'No Additives'],
    stock: 184,
    notes: [
      'Vivid mustard-gold color',
      'Warm, earthy aroma with a peppery finish',
      'Ideal for daily cooking and golden milk',
    ],
  },
  {
    id: 'p-002',
    slug: 'whole-turmeric-root',
    name: 'Whole Turmeric Root',
    tagline: 'Raw rhizomes, the way our grandmothers used.',
    description:
      'Sun-dried whole turmeric rhizomes — grate, slice, or grind at home for the freshest flavor and aroma.',
    longDescription:
      'For the purist. These dried whole rhizomes carry the full expression of the harvest — strong aroma, deeper bitterness, and a more vibrant pigment release. Best stored in a cool, dry jar and freshly ground as needed.',
    weight: '500g',
    price: 599,
    image: '/images/product-root.jpg',
    curcumin: '3.0% curcumin',
    origin: 'Erode, Tamil Nadu',
    badges: ['Sun Dried', 'Single Origin', 'Hand Sorted'],
    stock: 96,
    notes: [
      'Perfect for grating into curries and rasams',
      'Ayurvedic kitchens and home medicine',
      'Long shelf life when stored airtight',
    ],
  },
  {
    id: 'p-003',
    slug: 'lakadong-reserve',
    name: 'Lakadong Reserve',
    tagline: 'The world\u2019s most potent turmeric — 7% curcumin.',
    description:
      'A small-batch reserve of the rare Lakadong variety from the Jaintia Hills, prized for its extraordinary curcumin content.',
    longDescription:
      'Sourced under direct relationship with a partner family in Meghalaya, our Lakadong Reserve is hand-cured at altitude and stone-ground in tiny batches. Expect a deep blood-orange hue and a notably warmer, almost honeyed aroma. Limited release each season.',
    weight: '200g',
    price: 749,
    image: '/images/product-lakadong.jpg',
    curcumin: '7.0% curcumin',
    origin: 'Jaintia Hills, Meghalaya',
    badges: ['Rare Variety', '7% Curcumin', 'Limited Batch'],
    stock: 42,
    notes: [
      'Highest natural curcumin grade',
      'For wellness drinks, tonics, and golden lattes',
      'Released in small seasonal batches',
    ],
  },
];
