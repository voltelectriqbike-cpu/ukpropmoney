import type { StaticImageData } from 'next/image';
import heroPropImg from '@/src/assets/images/hero_uk_prop_money_1796796554066.jpg';
import polymerNotesImg from '@/src/assets/images/prop_polymer_notes_1796796554492.jpg';
import studioBundlesImg from '@/src/assets/images/prop_studio_bundles_1796796555279.jpg';
import filmSetCurrencyImg from '@/src/assets/images/film_set_currency_1796796555507.jpg';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PropCollection {
  sku: string;
  name: string;
  category: string;
  denominationMix: string;
  noteCount: string;
  priceGbp: string;
  cameraGrade: string;
  summary: string;
  href: string;
  image: StaticImageData;
  imageAlt: string;
}

export interface SpecComparisonRow {
  specification: string;
  standardPolymer: string;
  cinemaDoubleSided: string;
  periodLinenCotton: string;
}

export interface HubSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface HubPageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  lead: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  heroImage: StaticImageData;
  heroAlt: string;
  sections: HubSection[];
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export const HERO_MEDIA = {
  image: heroPropImg,
  alt: 'Strapped bundles of legally compliant UK prop money with SPECIMEN markings beside a cinema clapperboard and lens on dark slate',
};

export const TRUST_METRICS = [
  {
    value: '1,400+',
    label: 'UK productions supplied',
    detail: 'Film, TV & stage shoots since 2019',
  },
  {
    value: '100%',
    label: 'BoE guideline compliant',
    detail: 'Forgery Act 1981 safe specs',
  },
  {
    value: '24 hr',
    label: 'Tracked UK studio dispatch',
    detail: 'Same-day London courier option',
  },
  {
    value: '4K / 8K',
    label: 'Anti-glare matte finish',
    detail: 'Calibrated for cinema optics',
  },
] as const;

export const PROP_COLLECTIONS: PropCollection[] = [
  {
    sku: 'UKP-POLY-MIX',
    name: 'British Polymer Prop Banknote Set',
    category: 'Polymer Series',
    denominationMix: '£5, £10, £20 & £50',
    noteCount: '100 notes / pack',
    priceGbp: '£29.00',
    cameraGrade: 'Mid-to-close framing',
    summary:
      'Matte-coated polymer substrate engineered to eliminate harsh studio specular highlights while holding crisp colour accuracy under tungsten and LED rigs.',
    href: '/british-prop-banknotes',
    image: polymerNotesImg,
    imageAlt:
      'Fanned British polymer prop banknotes in £5, £10, £20 and £50 prop styles marked SPECIMEN on a light slate pedestal',
  },
  {
    sku: 'UKP-CASE-50K',
    name: 'Studio Production Briefcase Kit',
    category: 'Bulk Film Bundles',
    denominationMix: '£10, £20 & £50 Banded',
    noteCount: '2,500 notes (25 wads)',
    priceGbp: '£245.00',
    cameraGrade: 'Full-frame & dolly shots',
    summary:
      'Pre-strapped 100-note bundles with authentic paper currency bands inside a brushed aluminium prop case ready for immediate art department dressing.',
    href: '/prop-money-packs-pricing',
    image: studioBundlesImg,
    imageAlt:
      'Brushed aluminium prop department case filled with strapped £10, £20 and £50 British prop money bundles',
  },
  {
    sku: 'UKP-BESPOKE-SET',
    name: 'Cinema Close-Up & Period Currency',
    category: 'Bespoke & Aged',
    denominationMix: 'Custom or Pre-Polymer',
    noteCount: '200 notes / run',
    priceGbp: '£89.00',
    cameraGrade: 'Macro & tight hand-offs',
    summary:
      'Hand-distressed linen-cotton notes and bespoke fictional Bank of Britannia issues tailored for tight hero inserts and historical UK dramas.',
    href: '/bespoke-production-printing',
    image: filmSetCurrencyImg,
    imageAlt:
      'UK soundstage cinema camera rig on a dolly filming British prop banknotes laid out on a mahogany desk',
  },
];

export const SPEC_COMPARISON: SpecComparisonRow[] = [
  {
    specification: 'Substrate Material',
    standardPolymer: '260gsm matte polymer-film',
    cinemaDoubleSided: '300gsm biaxially oriented polymer',
    periodLinenCotton: '115gsm tactile cotton-rag paper',
  },
  {
    specification: 'Legal Compliance Mark',
    standardPolymer: 'SPECIMEN + Prop Notice',
    cinemaDoubleSided: '125% scale & Prop Seal',
    periodLinenCotton: 'Fictional Crest + PROP ONLY',
  },
  {
    specification: 'Printing Format',
    standardPolymer: 'Single-sided (blank reverse)',
    cinemaDoubleSided: 'Double-sided (non-tender)',
    periodLinenCotton: 'Double-sided aged ink',
  },
  {
    specification: 'Optimal Camera Distance',
    standardPolymer: '1.5m+ wide & mid shots',
    cinemaDoubleSided: '0.4m+ close-ups & flips',
    periodLinenCotton: 'Macro & tabletop inserts',
  },
  {
    specification: 'Anti-Glare Coating',
    standardPolymer: 'Satin anti-reflection varnish',
    cinemaDoubleSided: 'Cinema matte micro-finish',
    periodLinenCotton: 'Uncoated natural fibre',
  },
  {
    specification: 'Bundle Strapping',
    standardPolymer: 'Printed £1,000 / £2,000 bands',
    cinemaDoubleSided: 'Clean kraft & BoE-style bands',
    periodLinenCotton: 'Aged twine or vintage bands',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Is UK prop money legal to buy and use on film sets?',
    answer:
      'Yes. UK prop money is completely legal for film, television, photography, magic, and theatre when produced in accordance with Bank of England reproduction rules and the Forgery and Counterfeiting Act 1981. Every note we supply features mandatory compliance alterations—such as single-sided printing, non-standard scale ratios, or clear SPECIMEN / PROP USE ONLY typography—so it can never be mistaken for legal tender.',
  },
  {
    question: 'What is the difference between single-sided and double-sided British prop money?',
    answer:
      'Single-sided British prop money prints the prop design on the face only with a plain or clearly marked reverse, making it ideal for stacked bundles, briefcases, and mid-range shots at lower cost. Double-sided cinema prop notes are printed on both sides using legally altered dimensions (at least 25% larger or smaller than circulating notes) or fictional heraldry so actors can fan, count, and drop bills freely on camera.',
  },
  {
    question: 'Do your British prop banknotes look realistic under 4K and 8K cinema cameras?',
    answer:
      'Yes. Standard glossy paper reflects harsh studio LEDs and reads as artificial on digital sensors. Our UK prop money uses calibrated matte polymer and cotton-rag stocks with colour-corrected inks designed to match the tonal balance of genuine £5, £10, £20, and £50 denominations on ARRI, RED, and Sony Venice cameras.',
  },
  {
    question: 'How fast can you dispatch UK prop money to London and regional studios?',
    answer:
      'Orders placed before 15:00 GMT ship the same business day via Royal Mail Special Delivery Guaranteed or DPD Next Day. For urgent productions filming in Soho, Pinewood, Leavesden, or Elstree, we also arrange dedicated same-day courier drops directly to your art department.',
  },
  {
    question: 'Can I request aged, distressed, or custom-branded UK prop banknotes?',
    answer:
      'Yes. Our bespoke production desk creates weathered, creased, and stain-washed British prop money for period dramas, as well as 100% original fictional currency bearing your film title or fictional bank emblem for tight macro insert shots.',
  },
];

export const HUB_PAGES: HubPageData[] = [
  {
    slug: 'british-prop-banknotes',
    metaTitle: 'British Prop Banknotes & Polymer Sets',
    metaDescription:
      'Explore authentic British prop banknotes in £5, £10, £20, and £50 denominations. Compliant UK prop money printed on tactile polymer and linen-cotton stock.',
    kicker: 'Collections · Polymer & Cotton Prop Issues',
    h1: 'British Prop Banknotes: Compliant Polymer & Linen-Cotton Sets',
    lead: 'Engineered for art departments, prop masters, and commercial photographers who require true-to-life British prop money that passes legal scrutiny off-camera and reads sharply on screen.',
    publishedAt: '2026-01-12',
    updatedAt: '2026-11-18',
    readTime: '5 min guide',
    heroImage: polymerNotesImg,
    heroAlt:
      'Fanned British polymer prop banknotes in £5, £10, £20 and £50 styles marked SPECIMEN on light slate',
    sections: [
      {
        id: 'denomination-lineup',
        heading: 'Full £5, £10, £20 & £50 British Prop Denomination Lineup',
        paragraphs: [
          'Modern British circulation relies on polymer substrates with distinctive colour palettes: teal £5, burnt-orange £10, royal-purple £20, and crimson £50 notes. If your camera frames a cash register, wallet, or table spread using mismatched paper sizes, seasoned viewers notice immediately.',
          'Our British prop banknotes preserve the iconic colour temperature and compositional balance of contemporary UK currency while incorporating mandatory legal differentiators. Each denomination is colour-profiled under D65 studio daylight so skin tones and prop notes balance naturally in post-production grading.',
        ],
        bullets: [
          '£5 Polymer Style: Crisp teal-blue palette ideal for everyday pocket and till filler.',
          '£10 Polymer Style: Warm copper-orange tones suited for retail and bar scene dressing.',
          '£20 Polymer Style: Rich violet-purple stock, our highest-demand note for briefcases and hand-offs.',
          '£50 Polymer Style: Deep red-crimson styling reserved for high-stakes heist and drama sequences.',
        ],
      },
      {
        id: 'polymer-vs-paper',
        heading: 'Matte Polymer vs. Linen-Cotton Paper Substrates',
        paragraphs: [
          'Choosing the right substrate depends on how actors interact with the notes. Polymer-film prop notes mimic the crisp snap and semi-translucent window geometry of modern sterling, making them ideal for wallet pulls and cash-counting scenes.',
          'For older period pieces set prior to 2016—or scenes requiring heavy crumpling, burning (with pyrotechnic supervision), or folding—our 115gsm cotton-rag linen paper absorbs crease lines naturally without spring-back.',
        ],
        table: {
          headers: ['Denomination', 'Pack Quantity', 'Substrate', 'Bundle Weight', 'Pack Price'],
          rows: [
            ['£5 Prop Notes', '100 notes (£500 prop value)', 'Matte Polymer', '95g', '£24.00'],
            ['£10 Prop Notes', '100 notes (£1,000 prop value)', 'Matte Polymer', '102g', '£27.00'],
            ['£20 Prop Notes', '100 notes (£2,000 prop value)', 'Matte Polymer', '108g', '£29.00'],
            ['£50 Prop Notes', '100 notes (£5,000 prop value)', 'Matte Polymer', '114g', '£32.00'],
            ['Mixed Studio Set', '200 notes (50 of each)', 'Matte Polymer', '210g', '£54.00'],
          ],
        },
      },
      {
        id: 'filler-vs-hero',
        heading: 'Combining Hero Top Notes with Filler Bundles',
        paragraphs: [
          'Experienced UK property masters rarely fill an entire duffel bag with hero-grade double-sided notes. Instead, they place two hero notes on the top and bottom of each 100-note strap and fill the core with single-sided filler wads.',
          'This dual-layer method keeps budgets lean while delivering authentic stack thickness, realistic paper currency straps, and clean close-up performance whenever an actor lifts the top bundle.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do your British prop banknotes have blank backs?',
        answer:
          'Our standard single-sided packs feature a blank or prop-stamped reverse to comply strictly with Bank of England single-sided reproduction rules. If your script requires flipping notes in mid-air, choose our double-sided scaled cinema series.',
      },
      {
        question: 'Are currency straps included with 100-note packs?',
        answer:
          'Yes. Every 100-note pack arrives pre-banded with an authentic matte paper currency strap matching the denomination total, plus two spare unglued bands for re-dressing between takes.',
      },
    ],
    relatedSlugs: [
      'film-tv-prop-currency',
      'bank-of-england-compliance-guide',
      'prop-money-packs-pricing',
    ],
  },
  {
    slug: 'film-tv-prop-currency',
    metaTitle: 'UK Prop Money for Film, TV & Music Videos',
    metaDescription:
      'Camera-ready UK prop money engineered for 4K and 8K cinema lenses. Non-reflective British prop banknotes trusted by UK art departments and prop masters.',
    kicker: 'Production Workflows · Cinema & Stage Optics',
    h1: 'UK Prop Money for Film, Television & Music Video Shoots',
    lead: 'Designed in collaboration with British property masters and gaffers so every bundle performs reliably under cinema lighting, slow-motion money drops, and high-resolution digital sensors.',
    publishedAt: '2026-01-20',
    updatedAt: '2026-11-22',
    readTime: '6 min guide',
    heroImage: filmSetCurrencyImg,
    heroAlt:
      'Cinema camera dolly rig inside a UK soundstage filming British prop banknotes on a mahogany desk',
    sections: [
      {
        id: 'optics-and-glare',
        heading: 'Solving Specular Glare on Modern Digital Sensors',
        paragraphs: [
          'Cheap novelty cash printed on coated silk paper acts like a mirror under overhead softboxes and hard tungsten spots, blowing out highlights on RED V-Raptor or ARRI Alexa 35 sensors.',
          'Every sheet of our UK prop money receives a calibrated micro-matte varnish that scatters directional key light evenly. Even when shooting overhead flat-lays or tilted table spreads, denomination numerals remain legible without blown-out sheen.',
        ],
      },
      {
        id: 'action-sequences',
        heading: 'Weighting & Aerodynamics for Cash Drops & Fanning',
        paragraphs: [
          'Music videos and heist sequences frequently call for loose notes fluttering in front of a high-frame-rate Phantom camera or bursting from a rigged squib briefcase.',
          'Our 260gsm polymer-film notes are precision die-cut with micro-bevelled edges so stacks separate cleanly without static cling. For outdoor wind-machine shoots, we recommend our heavier 300gsm cinema stock to prevent notes from folding mid-flight.',
        ],
        bullets: [
          'Zero static cling straight out of the shrink-wrapped bundle.',
          'True-to-scale visual proportions from 1.5m and wider.',
          'High-contrast micro-detail that avoids moiré interference patterns on 4K sensors.',
          'Available in pre-shuffled loose sacks of 1,000 or 5,000 notes for confetti cannons.',
        ],
      },
      {
        id: 'continuity-management',
        heading: 'Maintaining Continuity Across Multi-Week Shoots',
        paragraphs: [
          'When shooting out of sequence across multiple locations, running short on matching prop cash mid-week halts production. We keep batch-matched dye lots on file for 12 months so art departments can reorder identical UK prop money packs for pick-up shots and reshoots.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you deliver directly to Pinewood, Leavesden, or Elstree Studios?',
        answer:
          'Yes. We dispatch daily via tracked next-day courier across the UK and offer dedicated same-day van delivery to London, Pinewood, Warner Bros. Leavesden, Elstree, and Manchester production offices.',
      },
      {
        question: 'How many prop notes are needed to fill a standard briefcase?',
        answer:
          'A standard 18-inch aluminium prop briefcase holds approximately 24 to 30 strapped 100-note bundles (2,400–3,000 notes) laid in neat grid rows, or 4,000+ loose tumbled notes.',
      },
    ],
    relatedSlugs: [
      'british-prop-banknotes',
      'prop-money-packs-pricing',
      'bespoke-production-printing',
    ],
  },
  {
    slug: 'bank-of-england-compliance-guide',
    metaTitle: 'UK Prop Money Compliance & Legal Guide',
    metaDescription:
      'Understand Bank of England reproduction rules and the Forgery and Counterfeiting Act 1981 for British prop money on UK film sets, music shoots, and stage.',
    kicker: 'Compliance · Forgery & Counterfeiting Act 1981',
    h1: 'UK Prop Money Compliance & Legal Reproduction Guide',
    lead: 'Understanding Section 18 of the Forgery and Counterfeiting Act 1981 and Bank of England banknote reproduction conditions so your production stays 100% legally protected.',
    publishedAt: '2026-02-02',
    updatedAt: '2026-11-28',
    readTime: '7 min guide',
    heroImage: heroPropImg,
    heroAlt:
      'Compliant UK prop money stacks marked SPECIMEN beside a film clapperboard on dark slate',
    sections: [
      {
        id: 'legal-framework',
        heading: 'Statutory Rules Under UK Law',
        paragraphs: [
          'In the United Kingdom, reproducing genuine Bank of England banknotes without written consent is restricted under the Forgery and Counterfeiting Act 1981 (Section 18) and Bank of England copyright rules.',
          'Productions that attempt to print high-resolution scans of real sterling risk seizure by police, insurance invalidation, and criminal liability. Working exclusively with compliant British prop money eliminates legal friction for producers, broadcasters, and clearance lawyers.',
        ],
      },
      {
        id: 'mandatory-safeguards',
        heading: 'Core Requirements for Compliant British Prop Money',
        paragraphs: [
          'To ensure prop currency cannot be confused with genuine tender in hand or circulation, compliant prop notes apply one or more structural safeguards established in UK reproduction guidelines:',
        ],
        bullets: [
          'Single-Sided Printing: Genuine dimensions may only be approached when printed on one side, leaving the reverse blank or boldly stamped.',
          'Scale Differential: Double-sided prop notes must be at least 25% larger or 25% smaller in both length and width than the genuine banknote.',
          'Prominent Prop Markings: Clear wording such as SPECIMEN, PROP USE ONLY, or fictional issuing authority names (e.g., Bank of Albion Props) printed in legible contrast.',
          'Non-Security Substrate: No genuine metallic security threads, UV phosphors, or raised intaglio tactile security features.',
        ],
      },
      {
        id: 'broadcast-clearance',
        heading: 'Documentation for Broadcaster & Studio Clearances',
        paragraphs: [
          'BBC, ITV, Channel 4, Sky, and international streamers frequently ask production coordinators for proof that on-screen currency complies with UK regulations. Every commercial order from UK Prop Money includes a signed Production Compliance Certificate detailing substrate specs, scale variations, and legal non-tender declarations.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can UK prop money be taken onto public transport or outside the set?',
        answer:
          'We strongly advise transporting prop currency inside labelled "FILM PROP DEPT" cases accompanied by your production call sheet and our compliance certificate. Never attempt to pass or handle prop money in retail environments.',
      },
      {
        question: 'Does this guidance apply to Scottish and Northern Irish prop notes too?',
        answer:
          'Yes. Banknotes issued by Scottish and Northern Irish clearing banks are also protected under UK counterfeiting legislation and follow equivalent non-tender prop safeguards.',
      },
    ],
    relatedSlugs: [
      'british-prop-banknotes',
      'film-tv-prop-currency',
      'bespoke-production-printing',
    ],
  },
  {
    slug: 'prop-money-packs-pricing',
    metaTitle: 'UK Prop Money Packs & Studio Bundle Pricing',
    metaDescription:
      'Compare UK prop money bundle prices from single £1,000 prop wads to full £100,000 production cases. Transparent GBP pricing with next-day UK delivery.',
    kicker: 'Pricing · Packs & Studio Volume Tiers',
    h1: 'UK Prop Money Packs, Bulk Bundles & Studio Pricing',
    lead: 'Transparent GBP pricing for solo content creators, independent shorts, and full-scale feature film art departments—backed by same-day warehouse dispatch.',
    publishedAt: '2026-02-14',
    updatedAt: '2026-12-01',
    readTime: '4 min guide',
    heroImage: studioBundlesImg,
    heroAlt:
      'Brushed aluminium film production briefcase filled with strapped £10, £20 and £50 British prop money bundles',
    sections: [
      {
        id: 'standard-packs',
        heading: 'Ready-to-Ship UK Prop Money Pack Tiers',
        paragraphs: [
          'All ready-to-ship packs are held in stock at our London warehouse. Prices below include VAT and standard kraft paper currency bands. Volume trade discounts apply automatically at 10+ bundles.',
        ],
        table: {
          headers: ['Bundle Tier', 'Total Notes', 'Prop Face Value', 'Ideal Use Case', 'Price (inc. VAT)'],
          rows: [
            ['Single Wad (100 Notes)', '100 notes', '£2,000 (£20s)', 'Wallet pulls & social shoots', '£29.00'],
            ['Director Trio (300 Notes)', '300 notes', '£6,000 Mixed', 'Tabletop & music videos', '£78.00'],
            ['Art Dept 10-Pack', '1,000 notes', '£20,000 (£20s)', 'Cash bags & register dressing', '£149.00'],
            ['Studio Case Kit (25-Pack)', '2,500 notes', '£50,000 Mixed', 'Aluminium briefcase included', '£245.00'],
            ['Vault Bulk Pallet (100-Pack)', '10,000 notes', '£200,000+ Mixed', 'Heist vaults & feature films', '£690.00'],
          ],
        },
      },
      {
        id: 'delivery-rates',
        heading: 'UK Courier & Studio Dispatch Rates',
        paragraphs: [
          'Orders over £120 qualify for complimentary DPD Next-Day Tracked delivery across Mainland UK. Orders under £120 ship for £5.95 via Royal Mail Tracked 24. Need props on set today? Book our dedicated M25 / Pinewood / Leavesden runner service via our enquiry desk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you accept studio purchase orders (POs) and BACS?',
        answer:
          'Yes. Established UK production companies, broadcasters, and theatre groups can request 14-day net invoice terms or submit a studio purchase order directly through our order enquiry page.',
      },
      {
        question: 'Can I mix denominations within a Studio Case Kit?',
        answer:
          'Yes. You can specify any split across £5, £10, £20, and £50 prop bundles at no extra fee—most art departments request ten £20 wads, ten £50 wads, and five £10 wads.',
      },
    ],
    relatedSlugs: [
      'british-prop-banknotes',
      'film-tv-prop-currency',
      'bespoke-production-printing',
    ],
  },
  {
    slug: 'bespoke-production-printing',
    metaTitle: 'Bespoke British Prop Currency & Aged Notes',
    metaDescription:
      'Commission custom-aged British prop money, period sterling designs, and branded stage currency tailored to your production script and camera framing needs.',
    kicker: 'Bespoke Desk · Custom & Aged Props',
    h1: 'Bespoke British Prop Currency, Period Issues & Aged Notes',
    lead: 'When off-the-shelf modern polymer notes will not fit a 1970s thriller, macro hero insert, or fictional world-build, our bespoke print workshop crafts script-specific UK prop money in 5–7 working days.',
    publishedAt: '2026-03-04',
    updatedAt: '2026-12-03',
    readTime: '5 min guide',
    heroImage: filmSetCurrencyImg,
    heroAlt:
      'Period film set mahogany table with bespoke British prop notes under cinema dolly camera',
    sections: [
      {
        id: 'aging-weathering',
        heading: 'Hand-Aged & Distressed UK Prop Money',
        paragraphs: [
          'Brand-new crisp stacks look unnatural when a script calls for street-level cash, forgotten attic stashes, or laundered ransom notes. Our scenic finishing team hand-distresses cotton-rag notes using theatrical tea-staining, edge-fraying, fold-creasing, and subtle grime washes.',
          'Each weathered bundle is air-dried flat and lightly re-pressed so it still handles cleanly on set while reading with decades of wear on close-up lenses.',
        ],
      },
      {
        id: 'custom-heraldry',
        heading: '100% Original Fictional British Currency for Macro Inserts',
        paragraphs: [
          'For extreme macro shots where every millimetre of engraving fills a 60-foot cinema screen, productions often prefer completely original artwork—replacing portraits with cast members, directors, or fictional royal crests while preserving classic British guilloché linework.',
        ],
        bullets: [
          'Custom engraving and guilloché border design included.',
          'Available in 1920s white £5 fivers, 1980s paper series, or futuristic polymer.',
          'Minimum bespoke print run of just 200 notes with 5-day turnaround.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you include an actor’s portrait on bespoke British prop money?',
        answer:
          'Yes. With written talent release confirmation from your production office, our illustrators engrave halftone portraits of cast members in classic banknote line-art style.',
      },
      {
        question: 'What is the lead time for bespoke aged prop bundles?',
        answer:
          'Hand-aging on existing stock takes 48–72 hours. Full custom artwork origination and bespoke printing takes 5–7 working days from artwork sign-off.',
      },
    ],
    relatedSlugs: [
      'british-prop-banknotes',
      'bank-of-england-compliance-guide',
      'prop-money-packs-pricing',
    ],
  },
];

export function getHubPageBySlug(slug: string): HubPageData | undefined {
  return HUB_PAGES.find((page) => page.slug === slug);
}

export function getRelatedHubPages(slugs: string[]): HubPageData[] {
  return slugs
    .map((slug) => getHubPageBySlug(slug))
    .filter((page): page is HubPageData => Boolean(page));
}
