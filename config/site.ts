export const siteConfig = {
  name: 'UK Prop Money',
  legalName: 'UK Prop Money Supply Ltd',
  baseUrl: 'https://ukpropmoney.com',
  titleTemplate: '%s | UK Prop Money',
  defaultTitle: 'UK Prop Money & British Prop Money for Film & TV',
  defaultDescription:
    'Shop legally compliant UK prop money and British prop banknotes for film, TV, music videos, and theatre. Authentic polymer props with next-day UK dispatch.',
  locale: 'en_GB',
  primaryKeywords: ['uk prop money', 'british prop money'],
  contact: {
    email: 'order@ukpropmoney.com',
    phone: '+44 20 7946 0821',
    hours: 'Mon–Fri, 08:30–18:00 GMT',
    dispatchLocation: 'Unit 14, Soho Production Yard, London W1F 8HT, United Kingdom',
    studioAreas: 'Pinewood, Leavesden, Elstree, Manchester & Nationwide UK',
  },
  social: {
    twitterHandle: '@ukpropmoney',
    linkedin: 'https://www.linkedin.com/company/ukpropmoney',
    instagram: 'https://www.instagram.com/ukpropmoney',
  },
  mainNav: [
    { label: 'Shop', href: '/products' },
    { label: 'Collections', href: '/british-prop-banknotes' },
    { label: 'Compliance', href: '/bank-of-england-compliance-guide' },
    { label: 'Pricing', href: '/prop-money-packs-pricing' },
  ],
  footerHubLinks: [
    { label: 'British Pounds Shop', href: '/products' },
    { label: 'British Prop Banknotes', href: '/british-prop-banknotes' },
    { label: 'Film & TV Prop Currency', href: '/film-tv-prop-currency' },
    { label: 'Compliance & Legal Guide', href: '/bank-of-england-compliance-guide' },
    { label: 'Packs & Studio Pricing', href: '/prop-money-packs-pricing' },
    { label: 'Bespoke & Aged Notes', href: '/bespoke-production-printing' },
    { label: 'Order & Studio Enquiries', href: '/contact' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
