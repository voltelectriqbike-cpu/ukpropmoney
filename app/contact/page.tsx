import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact & Studio Orders',
  description:
    'Request bespoke UK prop money packs, bulk British prop banknote bundles, or compliance advice for UK film and TV shoots. Fast nationwide studio dispatch.',
  alternates: {
    canonical: `${siteConfig.baseUrl}/contact`,
  },
  openGraph: {
    title: `Contact & Studio Orders | ${siteConfig.name}`,
    description:
      'Request bespoke UK prop money packs, bulk British prop banknote bundles, or compliance advice for UK film and TV shoots. Fast nationwide studio dispatch.',
    url: `${siteConfig.baseUrl}/contact`,
    type: 'website',
  },
};

export default function ContactPage() {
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
        name: 'Contact & Studio Orders',
        item: `${siteConfig.baseUrl}/contact`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <li>
                <Link href="/" className="transition-colors hover:text-emerald-800 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </li>
              <li aria-current="page" className="text-slate-900">
                Contact &amp; Studio Orders
              </li>
            </ol>
          </nav>

          <h1
            className="font-serif font-bold tracking-tight text-slate-900"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.12, textWrap: 'balance' }}
          >
            Order UK Prop Money &amp; Studio Production Bundles
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            Submit your denomination breakdown, shoot dates, or purchase order details. Our London
            desk confirms stock allocation and dispatch timing within two business hours.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <section className="lg:col-span-7" aria-labelledby="enquiry-form-heading">
            <h2
              id="enquiry-form-heading"
              className="mb-6 font-serif text-2xl font-bold text-slate-900"
            >
              Production Order &amp; Quote Form
            </h2>
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              <ContactForm />
            </div>
          </section>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                London Dispatch &amp; Trade Desk
              </h2>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-slate-900">Studio Dispatch Hub</dt>
                  <dd className="mt-1 text-slate-600">{siteConfig.contact.dispatchLocation}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">Direct Orders Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-emerald-800 underline-offset-4 hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">Art Department Line</dt>
                  <dd className="mt-1 font-mono tabular-nums text-slate-700">
                    {siteConfig.contact.phone}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">Operating Hours</dt>
                  <dd className="mt-1 text-slate-600">{siteConfig.contact.hours}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-3">
              <h2 className="text-base font-semibold text-slate-900">
                Before You Order
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Not sure whether your script needs single-sided filler bundles or double-sided
                scaled cinema notes? Review our technical guides first.
              </p>
              <ul className="space-y-2 pt-2 text-sm font-medium">
                <li>
                  <Link
                    href="/bank-of-england-compliance-guide"
                    className="text-emerald-800 underline-offset-4 hover:underline"
                  >
                    UK Prop Money Compliance &amp; Legal Guide →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/prop-money-packs-pricing"
                    className="text-emerald-800 underline-offset-4 hover:underline"
                  >
                    Compare UK Prop Money Pack Pricing →
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
