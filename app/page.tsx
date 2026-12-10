import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { siteConfig } from '@/config/site';
import {
  HERO_MEDIA,
  HOME_FAQS,
  HUB_PAGES,
  PROP_COLLECTIONS,
  SPEC_COMPARISON,
  TRUST_METRICS,
} from '@/lib/prop-data';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { getShopProductsByCategory } from '@/lib/products';

export const metadata: Metadata = {
  title: {
    absolute: 'UK Prop Money & British Prop Money for Film & TV',
  },
  description: siteConfig.defaultDescription,
  alternates: {
    canonical: siteConfig.baseUrl,
  },
  openGraph: {
    title: 'UK Prop Money & British Prop Money for Film & TV',
    description: siteConfig.defaultDescription,
    url: siteConfig.baseUrl,
    type: 'website',
  },
};

export default function HomePage() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.baseUrl,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    description: siteConfig.defaultDescription,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Unit 14, Soho Production Yard',
      addressLocality: 'London',
      postalCode: 'W1F 8HT',
      addressCountry: 'GB',
    },
    areaServed: 'United Kingdom',
    sameAs: [siteConfig.social.linkedin, siteConfig.social.instagram],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.baseUrl,
    description: siteConfig.defaultDescription,
    inLanguage: 'en-GB',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium tracking-wide text-slate-600">
                London Studio Supply · Forgery Act 1981 Compliant
              </p>
              <h1
                className="mt-4 font-serif font-bold tracking-tight text-slate-900"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)', lineHeight: 1.1, textWrap: 'balance' }}
              >
                UK Prop Money &amp; British Prop Money for Film, TV &amp; Stage
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Camera-ready British prop banknotes crafted on anti-glare matte polymer and tactile
                cotton-rag stock. Built for 4K cinema lenses with clear SPECIMEN compliance markings
                and tracked next-day UK dispatch.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <span>Shop British Pounds</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/bank-of-england-compliance-guide"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  Read Compliance Guide
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
                <Image
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  width={1280}
                  height={720}
                  priority
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Trust & Authority Strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 lg:grid-cols-4">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums text-emerald-800 sm:text-3xl">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-slate-900">{metric.label}</p>
                <p className="text-xs text-slate-600">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured British Pounds Shop Grid */}
      <section className="bg-white py-16 lg:py-20" aria-labelledby="shop-british-pounds-heading">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-emerald-800">
                Direct Shop · British Pounds (£5, £10, £20 &amp; £50)
              </p>
              <h2
                id="shop-british-pounds-heading"
                className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Shop British Pounds Prop Banknotes
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              <span>Filter all denominations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {getShopProductsByCategory('British Pounds').map((product) => (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-slate-50 p-4"
                >
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    width={product.imageWidth}
                    height={product.imageHeight}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{product.category}</span>
                    <span>{product.isBestSeller ? 'Best Seller' : '4 Bundle Tiers'}</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-emerald-800 hover:underline underline-offset-4"
                    >
                      {product.name}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {product.description}
                  </p>
                  <div className="mt-auto flex items-baseline justify-between border-t border-slate-100 pt-4">
                    <div>
                      <span className="font-mono text-base font-bold tabular-nums text-slate-900">
                        From {product.price}
                      </span>
                      <span className="ml-1 text-xs text-slate-500">
                        ({product.originalPrice})
                      </span>
                    </div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4"
                    >
                      <span>Select</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Euro Bank Notes Secondary Collection Strip */}
          <div className="mt-14 border-t border-slate-200 pt-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium text-emerald-800">
                  International Productions · €5, €10, €20, €50, €100, €200 &amp; €500
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-slate-900">
                  Euro Prop Banknotes Collection
                </h3>
              </div>
              <Link
                href="/products?category=euro-bank-notes"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline whitespace-nowrap shrink-0"
              >
                <span>View all 7 Euro denominations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {getShopProductsByCategory('Euro Bank Notes')
                .slice(0, 4)
                .map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-emerald-700 hover:bg-white"
                  >
                    <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white p-1">
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        width={product.imageWidth}
                        height={product.imageHeight}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{product.name}</p>
                      <p className="mt-0.5 font-mono text-xs tabular-nums text-emerald-800">
                        From {product.price} ({product.originalPrice})
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Collections & Prop Currency Grid */}
      <section className="border-t border-slate-200 bg-white py-16 lg:py-24" aria-labelledby="collections-heading">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-emerald-800">
                Production Catalogue · £5, £10, £20 &amp; £50 Series
              </p>
              <h2
                id="collections-heading"
                className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                British Prop Money Engineered for Every Framing
              </h2>
            </div>
            <Link
              href="/prop-money-packs-pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              <span>Compare all pack pricing</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {PROP_COLLECTIONS.map((item) => (
              <article
                key={item.sku}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.sku}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>

                  <dl className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Denominations</dt>
                      <dd className="font-medium text-slate-900">{item.denominationMix}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Pack Volume</dt>
                      <dd className="font-mono tabular-nums text-slate-900">{item.noteCount}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Camera Framing</dt>
                      <dd className="font-medium text-slate-900">{item.cameraGrade}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                    <span className="font-mono text-base font-semibold tabular-nums text-slate-900">
                      From {item.priceGbp}
                    </span>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>View specs</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specification & Compliance Comparison */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 lg:py-24" aria-labelledby="specs-heading">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-emerald-800">
              Substrate &amp; Legal Matrix · Verified for UK Broadcast
            </p>
            <h2
              id="specs-heading"
              className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Choosing the Right British Prop Banknote Grade
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Match substrate stiffness, print format, and statutory scale markings to your shot
              list—avoiding unnecessary spend on background filler wads.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-900 text-white">
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Specification
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Standard Polymer Prop
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold text-emerald-300">
                    Double-Sided Cinema
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Period Linen-Cotton
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {SPEC_COMPARISON.map((row) => (
                  <tr key={row.specification} className="hover:bg-slate-50/70">
                    <th scope="row" className="px-5 py-4 font-semibold text-slate-900">
                      {row.specification}
                    </th>
                    <td className="px-5 py-4 font-mono text-xs tabular-nums text-slate-700 sm:text-sm">
                      {row.standardPolymer}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-medium tabular-nums text-emerald-900 sm:text-sm">
                      {row.cinemaDoubleSided}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs tabular-nums text-slate-700 sm:text-sm">
                      {row.periodLinenCotton}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 4-Step Editorial Workflow */}
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01. Shot-List Matching',
                body: 'Separate wide-shot briefcase filler from tight close-up hero bundles so your prop budget goes further.',
              },
              {
                step: '02. Statutory Verification',
                body: 'Every pack arrives with a signed UK Compliance Certificate referencing Forgery Act 1981 rules.',
              },
              {
                step: '03. Colour-Calibrated Print',
                body: 'Matte anti-reflection inks stop overhead softboxes from washing out polymer details on 4K sensors.',
              },
              {
                step: '04. Studio-Direct Logistics',
                body: 'Tracked 24-hour UK dispatch or same-day runner delivery to London, Pinewood, and Leavesden.',
              },
            ].map((item) => (
              <div key={item.step} className="border-t border-slate-300 pt-5">
                <h3 className="text-base font-semibold text-slate-900">{item.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hub Guides Directory + FAQ Section */}
      <section className="bg-white py-16 lg:py-24" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium text-emerald-800">
                  Knowledge Hub · Art Department Resources
                </p>
                <h2
                  className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900"
                  style={{ textWrap: 'balance' }}
                >
                  Production Guides &amp; Buying Hubs
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Explore detailed technical specifications, Bank of England reproduction rules, and
                  transparent GBP bundle pricing across our core UK prop money guides.
                </p>
              </div>

              <ul className="divide-y divide-slate-200 border-y border-slate-200">
                {HUB_PAGES.map((hub) => (
                  <li key={hub.slug}>
                    <Link
                      href={`/${hub.slug}`}
                      className="flex items-center justify-between gap-4 py-4 text-sm font-semibold text-slate-900 transition-colors hover:text-emerald-800"
                    >
                      <span>{hub.metaTitle}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="text-base font-semibold text-slate-900">
                  Need a custom quote or PO invoice?
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Our London prop desk quotes bulk studio orders, aged currency runs, and same-day
                  courier dispatch within two business hours.
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>14-day net studio Purchase Orders accepted</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>Batch-matched reorders stored for 12 months</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                >
                  Request Studio Quote
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-emerald-800">
                Frequently Asked Questions
              </p>
              <h2
                id="faq-heading"
                className="mt-2 mb-6 font-serif text-3xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                UK Prop Money Legal &amp; Production Answers
              </h2>
              <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
