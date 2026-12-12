export const siteConfig = {
  name: 'UK Prop Money',
  legalName: 'UK Prop Money Supply Ltd',
  tagline: 'Realistic Prop Money Built for 4K Cinema & UK Productions',
  logo: '/assets/aistudio/Gemini_Generated_Image_bve3c0bve3c0bve3_b92bffcb.jpeg',
  baseUrl: 'https://ukpropmoney.com',
  titleTemplate: '%s | UK Prop Money',
  defaultTitle: 'Realistic Prop Money | UK & British Prop Banknotes',
  defaultDescription:
    'Shop legally compliant realistic prop money and British polymer prop banknotes for film, TV, music videos, and photography. Tracked next-day UK dispatch.',
  locale: 'en_GB',
  primaryKeywords: [
    'realistic prop money',
    'uk prop money',
    'british prop money',
    'prop movie money',
  ],
  contact: {
    email: 'order@ukpropmoney.com',
    phone: '+44 20 7946 0821',
    whatsapp: '+44 7846530776',
    whatsappHref: 'https://wa.me/447846530776',
    hours: 'Mon–Fri, 08:30–18:00 GMT',
    studioAreas: 'Pinewood, Leavesden, Elstree, Manchester & Nationwide UK',
  },
  social: {
    twitterHandle: '@ukpropmoney',
    linkedin: 'https://www.linkedin.com/company/ukpropmoney',
    instagram: 'https://www.instagram.com/ukpropmoney',
  },
  mainNav: [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/products' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Contact', href: '/contact' },
    { label: 'Blog', href: '/blog' },
  ],
  footerHubLinks: [
    { label: 'British Pounds Shop', href: '/products' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Production Blog', href: '/blog' },
    { label: 'Packs & Studio Pricing', href: '/prop-money-packs-pricing' },
    { label: 'Bespoke & Aged Notes', href: '/bespoke-production-printing' },
    { label: 'Order & Studio Enquiries', href: '/contact' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
