import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Layers,
  MessageCircle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import { HERO_MEDIA } from '@/lib/prop-data';
import studioBundlesImg from '@/src/assets/images/prop_studio_bundles_1796796555279.jpg';
import filmSetCurrencyImg from '@/src/assets/images/film_set_currency_1796796555507.jpg';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'About Us — London Studio Prop Currency Desk',
  description:
    'Learn about UK Prop Money Supply Ltd in Soho, London. In-house matte polymer prop banknotes, Section 18 compliance certificates, and nationwide film studio dispatch.',
  alternates: {
    canonical: `${siteConfig.baseUrl}/about-us`,
  },
  openGraph: {
    title: `About Us — London Studio Prop Currency Desk | ${siteConfig.name}`,
    description:
      'In-house British and Euro prop currency calibrated for 4K cinema sensors, backed by UK compliance documentation and tracked studio delivery.',
    url: `${siteConfig.baseUrl}/about-us`,
    type: 'website',
  },
};

const PILLARS = [
  {
    title: 'Calibrated for 4K & 8K Optics',
    detail:
      'Every note is printed on anti-glare 260gsm and 300gsm matte polymer substrates—or 115gsm tactile cotton-rag paper for period dramas—calibrated under D65 studio light to avoid lens specular glare.',
    icon: Layers,
  },
  {
    title: 'Statutory UK Legal Safeguards',
    detail:
      'All British Pound and Euro prop issues adhere strictly to Section 18 of the Forgery and Counterfeiting Act 1981 and central bank rules, accompanied by broadcaster clearance documentation.',
    icon: ShieldCheck,
  },
  {
    title: 'Direct Soho & Studio Dispatch',
    detail:
      'Stock orders leave our London warehouse via tracked 24-hour courier, with dedicated same-day runner drops to Pinewood, Leavesden, Elstree, Manchester, and UK production offices.',
    icon: Truck,
  },
];

export default function AboutUsPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'About Us',
        item: `${siteConfig.baseUrl}/about-us`,
      },
    ],
  };

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.legalName,
    url: siteConfig.baseUrl,
    logo: `${siteConfig.baseUrl}${siteConfig.logo}`,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'London',
      addressCountry: 'GB',
    },
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={orgSchema} />

      <div className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-zinc-600">
              <li>
                <Link href="/" className="transition-colors hover:text-yellow-800 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
              </li>
              <li aria-current="page" className="text-zinc-900">
                About Us
              </li>
            </ol>
          </nav>

          <h1
            className="font-serif font-bold tracking-tight text-zinc-900"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.12, textWrap: 'balance' }}
          >
            Built in Soho for British Cinema, Television &amp; Stage
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg">
            {siteConfig.legalName} supplies camera-calibrated British Pound and Euro prop banknotes to
            property masters, commercial directors, and theatre art departments across the United Kingdom.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-yellow-800">
              Our Production Workshop · London W1F
            </p>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Precision Print Calibration Without Legal Risk
            </h2>
            <p className="text-base leading-relaxed text-zinc-700">
              Mass-market novelty cash curls under hot studio tungsten lamps, bounces harsh glare into
              cinema lenses, and leaves production coordinators without clearance documentation. From our
              dispatch yard in Soho, we print, guillotine, strap, and batch-record every series in-house.
            </p>
            <p className="text-base leading-relaxed text-zinc-700">
              Whether your call sheet requires a single strapped £2,000 prop wad for an editorial shoot or
              an aluminium briefcase kit holding 2,500+ banded notes for a multi-week drama unit, our
              colour lots remain archived for 12 months so pick-up shots match seamlessly.
            </p>

            <div className="grid grid-cols-2 gap-6 border-t border-zinc-200 pt-6">
              <div>
                <p className="font-serif text-2xl font-bold tabular-nums text-zinc-900">24 hr</p>
                <p className="mt-1 text-xs text-zinc-600">
                  Tracked UK dispatch for orders placed before 15:00 GMT
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold tabular-nums text-zinc-900">12 mo</p>
                <p className="mt-1 text-xs text-zinc-600">
                  Batch dye-lot archiving for continuity pick-up shots
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/products"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-yellow-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-yellow-800"
              >
                <span>Browse Prop Currency</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
              >
                <MessageCircle className="h-4 w-4 text-yellow-800" aria-hidden="true" />
                <span>WhatsApp Dispatch ({siteConfig.contact.whatsapp})</span>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
              <Image
                src={filmSetCurrencyImg}
                alt="Cinema camera dolly rig filming British prop banknotes on a studio mahogany desk"
                width={640}
                height={480}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid gap-4">
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
                <Image
                  src={studioBundlesImg}
                  alt="Aluminium production briefcase filled with strapped £10, £20 and £50 prop bundles"
                  width={640}
                  height={420}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white p-3">
                <Image
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  width={HERO_MEDIA.width}
                  height={HERO_MEDIA.height}
                  referrerPolicy="no-referrer"
                  className="h-44 w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50 py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-yellow-800">
              How We Work
            </p>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Three Standards Behind Every Production Order
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-zinc-200 bg-white p-6"
                >
                  <Icon className="h-5 w-5 text-yellow-800" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-lg font-bold text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-700">{item.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 lg:py-14">
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-zinc-200 bg-zinc-900 p-8 text-zinc-100 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <h2 className="font-serif text-2xl font-bold text-white">
              Need Custom Period Issues or Studio Purchase Orders?
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300">
              Serving {siteConfig.contact.studioAreas}. Reach our desk at{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-yellow-400 hover:underline">
                {siteConfig.contact.email}
              </a>{' '}
              or open a studio enquiry.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-yellow-600 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-yellow-500"
          >
            Contact Studio Desk
          </Link>
        </div>
      </section>
    </>
  );
}
