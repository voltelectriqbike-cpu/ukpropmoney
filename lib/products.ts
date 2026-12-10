export type ProductCurrency = 'GBP' | 'EUR';
export type ProductCategory = 'British Pounds' | 'Euro Bank Notes';

export interface ProductVariation {
  id: string;
  label: string;
  priceFormatted: string;
  numericPrice: number;
  yieldsWorth: string;
  yieldsNumeric: number;
  noteCount: number;
  badge?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ShopProduct {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  denomination: string;
  denominationNumeric: number;
  category: ProductCategory;
  currency: ProductCurrency;
  currencySymbol: '£' | '€';
  isBestSeller: boolean;
  price: string;
  numericPrice: number;
  originalPrice: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  seriesLabel: string;
  ratingValue: string;
  reviewCount: number;
  specs: ProductSpec[];
  variations: ProductVariation[];
}

export function formatCurrency(amount: number, currency: ProductCurrency = 'GBP'): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatGbp(amount: number): string {
  return formatCurrency(amount, 'GBP');
}

function buildVariations(
  denominationNumeric: number,
  currencySymbol: '£' | '€'
): ProductVariation[] {
  const formatVal = (val: number) => `${currencySymbol}${val.toLocaleString('en-GB')}`;
  return [
    {
      id: 'standard',
      label: 'Standard Package',
      priceFormatted: `${currencySymbol}100.00`,
      numericPrice: 100,
      yieldsWorth: formatVal(2500),
      yieldsNumeric: 2500,
      noteCount: Math.round(2500 / denominationNumeric),
    },
    {
      id: 'popular',
      label: 'Popular Package',
      priceFormatted: `${currencySymbol}266.67`,
      numericPrice: 266.67,
      yieldsWorth: formatVal(7000),
      yieldsNumeric: 7000,
      noteCount: Math.round(7000 / denominationNumeric),
      badge: 'Most Popular',
    },
    {
      id: 'pro',
      label: 'Pro Value',
      priceFormatted: `${currencySymbol}666.67`,
      numericPrice: 666.67,
      yieldsWorth: formatVal(21000),
      yieldsNumeric: 21000,
      noteCount: Math.round(21000 / denominationNumeric),
    },
    {
      id: 'bulk',
      label: 'Bulk Production',
      priceFormatted: `${currencySymbol}2,666.67`,
      numericPrice: 2666.67,
      yieldsWorth: formatVal(105000),
      yieldsNumeric: 105000,
      noteCount: Math.round(105000 / denominationNumeric),
      badge: 'Studio Tier',
    },
  ];
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  // British Pounds
  {
    id: 'buy-prop-money-20-pound-note-2500-worth',
    slug: 'buy-prop-money-20-pound-note-2500-worth',
    name: 'Prop Money £20 Pound Note',
    shortTitle: '£20 Pound Note Bundle',
    denomination: '£20',
    denominationNumeric: 20,
    category: 'British Pounds',
    currency: 'GBP',
    currencySymbol: '£',
    isBestSeller: true,
    price: '£100.00',
    numericPrice: 100,
    originalPrice: '£2,500 worth',
    image: '/images/products/20-pound-notes.png',
    imageWidth: 663,
    imageHeight: 376,
    imageAlt: 'Prop Money £20 Pound Note polymer prop currency bundle',
    metaTitle: 'Prop Money £20 Pound Note (£2,500–£105,000 Packs)',
    metaDescription:
      'Buy prop money £20 British Pound notes with Adam Smith portrait, hologram security strip, and UV markings for film, TV, and training shoots.',
    description:
      'Buy prop money 20 British Pound notes. High-quality replicas with Adam Smith portrait, hologram security strip, and UV markings for film production, educational training, and events.',
    seriesLabel: 'Adam Smith Series',
    ratingValue: '4.9',
    reviewCount: 12,
    specs: [
      { label: 'Currency Type', value: 'British Pounds (£)' },
      { label: 'Standard Package', value: '£100 (Get £2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Hologram strip & UV markings' },
    ],
    variations: buildVariations(20, '£'),
  },
  {
    id: 'buy-prop-money-50-pound-notes-2500-worth',
    slug: 'buy-prop-money-50-pound-notes-2500-worth',
    name: 'Prop Money £50 Pound Note',
    shortTitle: '£50 Pound Note Bundle',
    denomination: '£50',
    denominationNumeric: 50,
    category: 'British Pounds',
    currency: 'GBP',
    currencySymbol: '£',
    isBestSeller: true,
    price: '£100.00',
    numericPrice: 100,
    originalPrice: '£2,500 worth',
    image: '/images/products/50-pound-notes.png',
    imageWidth: 654,
    imageHeight: 382,
    imageAlt: 'Prop Money £50 Pound Note polymer prop currency bundle',
    metaTitle: 'Prop Money £50 Pound Note (£2,500–£105,000 Packs)',
    metaDescription:
      'Buy prop money £50 British Pound notes with metallic holograms, microprinting, and watermarks for film production, training, and events.',
    description:
      'Buy prop money 50 British Pound notes. High-quality replicas with metallic holograms, microprinting, and watermarks for film production, educational training, and event decorations.',
    seriesLabel: 'Classic Polymer Series',
    ratingValue: '4.8',
    reviewCount: 9,
    specs: [
      { label: 'Currency Type', value: 'British Pounds (£)' },
      { label: 'Standard Package', value: '£100 (Get £2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Metallic holograms & microprinting' },
    ],
    variations: buildVariations(50, '£'),
  },
  {
    id: 'buy-prop-money-10-pound-note-2500-worth',
    slug: 'buy-prop-money-10-pound-note-2500-worth',
    name: 'Prop Money £10 Pound Note',
    shortTitle: '£10 Pound Note Bundle',
    denomination: '£10',
    denominationNumeric: 10,
    category: 'British Pounds',
    currency: 'GBP',
    currencySymbol: '£',
    isBestSeller: false,
    price: '£100.00',
    numericPrice: 100,
    originalPrice: '£2,500 worth',
    image: '/images/products/10-pound-notes.png',
    imageWidth: 500,
    imageHeight: 500,
    imageAlt: 'Prop Money £10 Pound Note polymer prop currency bundle',
    metaTitle: 'Prop Money £10 Pound Note (£2,500–£105,000 Packs)',
    metaDescription:
      'Buy prop money £10 British Pound notes with Charles Darwin portrait, security threads, and UV elements for film, TV, training, and events.',
    description:
      'Buy prop money 10 British Pound notes. High-quality replicas with Charles Darwin portrait, security threads, and UV elements for film production, educational training, and novelty use.',
    seriesLabel: 'Charles Darwin Series',
    ratingValue: '4.8',
    reviewCount: 6,
    specs: [
      { label: 'Currency Type', value: 'British Pounds (£)' },
      { label: 'Standard Package', value: '£100 (Get £2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Security threads & UV elements' },
    ],
    variations: buildVariations(10, '£'),
  },
  {
    id: 'buy-prop-money-5-pound-note-2500-worth',
    slug: 'buy-prop-money-5-pound-note-2500-worth',
    name: 'Prop Money £5 Pound Note',
    shortTitle: '£5 Pound Note Bundle',
    denomination: '£5',
    denominationNumeric: 5,
    category: 'British Pounds',
    currency: 'GBP',
    currencySymbol: '£',
    isBestSeller: false,
    price: '£100.00',
    numericPrice: 100,
    originalPrice: '£2,500 worth',
    image: '/images/products/5-pound-notes.png',
    imageWidth: 494,
    imageHeight: 505,
    imageAlt: 'Prop Money £5 Pound Note polymer prop currency bundle',
    metaTitle: 'Prop Money £5 Pound Note (£2,500–£105,000 Packs)',
    metaDescription:
      'Buy prop money £5 British Pound notes with Winston Churchill portrait, holograms, and UV-reactive features for film, training, and novelty use.',
    description:
      'Buy prop money 5 British Pound notes. High-quality replicas with Winston Churchill portrait, holograms, and UV-reactive features for film production, educational training, and novelty purposes.',
    seriesLabel: 'Winston Churchill Series',
    ratingValue: '4.7',
    reviewCount: 3,
    specs: [
      { label: 'Currency Type', value: 'British Pounds (£)' },
      { label: 'Standard Package', value: '£100 (Get £2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Holograms & UV-reactive features' },
    ],
    variations: buildVariations(5, '£'),
  },

  // Euro Bank Notes
  {
    id: 'prop-money-5-euro-notes',
    slug: 'prop-money-5-euro-notes',
    name: 'Prop Money 5 Euro Notes',
    shortTitle: '€5 Euro Note Bundle',
    denomination: '€5',
    denominationNumeric: 5,
    category: 'Euro Bank Notes',
    currency: 'EUR',
    currencySymbol: '€',
    isBestSeller: false,
    price: '€100.00',
    numericPrice: 100,
    originalPrice: '€2,500 worth',
    image: '/images/products/5-euro-notes.jpg',
    imageWidth: 612,
    imageHeight: 408,
    imageAlt: 'Prop Money 5 Euro Notes polymer prop currency bundle',
    metaTitle: 'Prop Money 5 Euro Notes (€2,500–€105,000 Packs)',
    metaDescription:
      'Buy prop money 5 Euro notes featuring holograms, watermarks, and UV markers for film production, training simulations, and educational sets.',
    description:
      'Buy prop money 5 Euro notes. High-quality replicas with holograms, watermarks, and UV markers for film production, law enforcement training, and educational demonstrations.',
    seriesLabel: 'Europa €5 Series',
    ratingValue: '5.0',
    reviewCount: 1,
    specs: [
      { label: 'Currency Type', value: 'Euro Bank Notes (€)' },
      { label: 'Standard Package', value: '€100 (Get €2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Holograms, watermarks & UV markers' },
    ],
    variations: buildVariations(5, '€'),
  },
  {
    id: 'prop-money-10-euro-notes',
    slug: 'prop-money-10-euro-notes',
    name: 'Prop Money 10 Euro Notes',
    shortTitle: '€10 Euro Note Bundle',
    denomination: '€10',
    denominationNumeric: 10,
    category: 'Euro Bank Notes',
    currency: 'EUR',
    currencySymbol: '€',
    isBestSeller: false,
    price: '€100.00',
    numericPrice: 100,
    originalPrice: '€2,500 worth',
    image: '/images/products/10-euro-notes.jpg',
    imageWidth: 612,
    imageHeight: 408,
    imageAlt: 'Prop Money 10 Euro Notes polymer prop currency bundle',
    metaTitle: 'Prop Money 10 Euro Notes (€2,500–€105,000 Packs)',
    metaDescription:
      'Buy prop money 10 Euro notes featuring holograms, watermarks, and UV ink for film production, training simulations, and educational demos.',
    description:
      'Buy prop money 10 Euro notes. High-quality replicas with holograms, watermarks, and UV ink for film production, law enforcement training, and educational demonstrations.',
    seriesLabel: 'Europa €10 Series',
    ratingValue: '4.0',
    reviewCount: 1,
    specs: [
      { label: 'Currency Type', value: 'Euro Bank Notes (€)' },
      { label: 'Standard Package', value: '€100 (Get €2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Holograms, watermarks & UV ink' },
    ],
    variations: buildVariations(10, '€'),
  },
  {
    id: 'prop-money-20-euro-notes',
    slug: 'prop-money-20-euro-notes',
    name: 'Prop Money 20 Euro Notes',
    shortTitle: '€20 Euro Note Bundle',
    denomination: '€20',
    denominationNumeric: 20,
    category: 'Euro Bank Notes',
    currency: 'EUR',
    currencySymbol: '€',
    isBestSeller: false,
    price: '€100.00',
    numericPrice: 100,
    originalPrice: '€2,500 worth',
    image: '/images/products/20-euro-notes.jpg',
    imageWidth: 612,
    imageHeight: 408,
    imageAlt: 'Prop Money 20 Euro Notes polymer prop currency bundle',
    metaTitle: 'Prop Money 20 Euro Notes (€2,500–€105,000 Packs)',
    metaDescription:
      'Buy prop money 20 Euro notes with holograms, watermarks, and UV elements for film production, training exercises, and educational use.',
    description:
      'Buy prop money 20 Euro notes. High-quality replicas with holograms, watermarks, and UV elements for film production, law enforcement training, and educational purposes.',
    seriesLabel: 'Europa €20 Series',
    ratingValue: '5.0',
    reviewCount: 1,
    specs: [
      { label: 'Currency Type', value: 'Euro Bank Notes (€)' },
      { label: 'Standard Package', value: '€100 (Get €2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Holograms, watermarks & UV elements' },
    ],
    variations: buildVariations(20, '€'),
  },
  {
    id: 'prop-money-50-euro-notes',
    slug: 'prop-money-50-euro-notes',
    name: 'Prop Money 50 Euro Notes',
    shortTitle: '€50 Euro Note Bundle',
    denomination: '€50',
    denominationNumeric: 50,
    category: 'Euro Bank Notes',
    currency: 'EUR',
    currencySymbol: '€',
    isBestSeller: true,
    price: '€100.00',
    numericPrice: 100,
    originalPrice: '€2,500 worth',
    image: '/images/products/50-euro-notes.jpg',
    imageWidth: 612,
    imageHeight: 406,
    imageAlt: 'Prop Money 50 Euro Notes polymer prop currency bundle',
    metaTitle: 'Prop Money 50 Euro Notes (€2,500–€105,000 Packs)',
    metaDescription:
      'Buy prop money 50 Euro notes with holograms, security threads, and UV features for film production, training, and educational demonstrations.',
    description:
      'Buy prop money 50 Euro notes. High-quality replicas with holograms, security threads, and UV features for film production, law enforcement training, and educational demonstrations.',
    seriesLabel: 'Europa €50 Series',
    ratingValue: '5.0',
    reviewCount: 1,
    specs: [
      { label: 'Currency Type', value: 'Euro Bank Notes (€)' },
      { label: 'Standard Package', value: '€100 (Get €2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Holograms, security threads & UV' },
    ],
    variations: buildVariations(50, '€'),
  },
  {
    id: 'prop-money-100-euro-notes',
    slug: 'prop-money-100-euro-notes',
    name: 'Prop Money 100 Euro Notes',
    shortTitle: '€100 Euro Note Bundle',
    denomination: '€100',
    denominationNumeric: 100,
    category: 'Euro Bank Notes',
    currency: 'EUR',
    currencySymbol: '€',
    isBestSeller: true,
    price: '€100.00',
    numericPrice: 100,
    originalPrice: '€2,500 worth',
    image: '/images/products/100-euro-notes.jpg',
    imageWidth: 612,
    imageHeight: 406,
    imageAlt: 'Prop Money 100 Euro Notes polymer prop currency bundle',
    metaTitle: 'Prop Money 100 Euro Notes (€2,500–€105,000 Packs)',
    metaDescription:
      'Buy prop money 100 Euro notes with colour-shifting ink, watermarks, and holograms for film production, training, and educational demos.',
    description:
      'Buy prop money 100 Euro notes. High-quality replicas with color-shifting ink, watermarks, and holograms for film production, law enforcement training, and educational demonstrations.',
    seriesLabel: 'Europa €100 Series',
    ratingValue: '5.0',
    reviewCount: 1,
    specs: [
      { label: 'Currency Type', value: 'Euro Bank Notes (€)' },
      { label: 'Standard Package', value: '€100 (Get €2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Color-shifting ink, watermarks & holograms' },
    ],
    variations: buildVariations(100, '€'),
  },
  {
    id: 'prop-money-200-euro-notes',
    slug: 'prop-money-200-euro-notes',
    name: 'Prop Money 200 Euro Notes',
    shortTitle: '€200 Euro Note Bundle',
    denomination: '€200',
    denominationNumeric: 200,
    category: 'Euro Bank Notes',
    currency: 'EUR',
    currencySymbol: '€',
    isBestSeller: false,
    price: '€100.00',
    numericPrice: 100,
    originalPrice: '€2,500 worth',
    image: '/images/products/200-euro-notes.jpg',
    imageWidth: 612,
    imageHeight: 406,
    imageAlt: 'Prop Money 200 Euro Notes polymer prop currency bundle',
    metaTitle: 'Prop Money 200 Euro Notes (€2,500–€105,000 Packs)',
    metaDescription:
      'Buy prop money 200 Euro notes with holograms, metallic threads, and UV features for film production, training, and educational demonstrations.',
    description:
      'Buy prop money 200 Euro notes. High-quality replicas with holograms, metallic threads, and UV features for film production, law enforcement training, and educational demonstrations.',
    seriesLabel: 'Europa €200 Series',
    ratingValue: '5.0',
    reviewCount: 1,
    specs: [
      { label: 'Currency Type', value: 'Euro Bank Notes (€)' },
      { label: 'Standard Package', value: '€100 (Get €2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Holograms, metallic threads & UV' },
    ],
    variations: buildVariations(200, '€'),
  },
  {
    id: 'prop-money-500-euro-notes',
    slug: 'prop-money-500-euro-notes',
    name: 'Prop Money 500 Euro Notes',
    shortTitle: '€500 Euro Note Bundle',
    denomination: '€500',
    denominationNumeric: 500,
    category: 'Euro Bank Notes',
    currency: 'EUR',
    currencySymbol: '€',
    isBestSeller: false,
    price: '€100.00',
    numericPrice: 100,
    originalPrice: '€2,500 worth',
    image: '/images/products/500-euro-notes.jpg',
    imageWidth: 612,
    imageHeight: 406,
    imageAlt: 'Prop Money 500 Euro Notes polymer prop currency bundle',
    metaTitle: 'Prop Money 500 Euro Notes (€2,500–€105,000 Packs)',
    metaDescription:
      'Buy prop money 500 Euro notes with holograms, watermarks, and UV features for film production, training, and educational demonstrations.',
    description:
      'Buy prop money 500 Euro notes. High-quality replicas with holograms, watermarks, and UV features for film production, law enforcement training, and educational purposes.',
    seriesLabel: 'Europa €500 Series',
    ratingValue: '5.0',
    reviewCount: 1,
    specs: [
      { label: 'Currency Type', value: 'Euro Bank Notes (€)' },
      { label: 'Standard Package', value: '€100 (Get €2,500 worth)' },
      { label: 'Paper Stock', value: 'Premium Polymer Paper' },
      { label: 'Print Style', value: 'Double-Sided High-Res' },
      { label: 'Security Features', value: 'Holograms, watermarks & UV features' },
    ],
    variations: buildVariations(500, '€'),
  },
];

export function getShopProductBySlug(slug: string): ShopProduct | undefined {
  return SHOP_PRODUCTS.find((p) => p.slug === slug);
}

export function getShopProductsByCategory(category: ProductCategory): ShopProduct[] {
  return SHOP_PRODUCTS.filter((p) => p.category === category);
}
