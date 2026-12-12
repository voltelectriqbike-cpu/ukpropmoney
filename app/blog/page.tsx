import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { HUB_PAGES } from '@/lib/prop-data';
import { JsonLd } from '@/components/seo/JsonLd';
import { BlogIndexClient } from '@/components/blog/BlogIndexClient';

export const metadata: Metadata = {
  title: 'Blog — UK Prop Money Production & Compliance Guides',
  description:
    'Read field guides on British prop banknotes, 4K cinema camera optics, Bank of England Section 18 compliance rules, bundle pricing, and bespoke aged props.',
  alternates: {
    canonical: `${siteConfig.baseUrl}/blog`,
  },
  openGraph: {
    title: `Blog — UK Prop Money Production & Compliance Guides | ${siteConfig.name}`,
    description:
      'Production articles and legal reproduction guides for UK property masters, directors of photography, and studio coordinators.',
    url: `${siteConfig.baseUrl}/blog`,
    type: 'website',
  },
};

function resolveFilterKey(slug: string): 'collections' | 'production' | 'legal-pricing' {
  if (slug === 'film-tv-prop-currency') return 'production';
  if (slug === 'bank-of-england-compliance-guide' || slug === 'prop-money-packs-pricing') {
    return 'legal-pricing';
  }
  return 'collections';
}

export default function BlogPage() {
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
        name: 'Blog',
        item: `${siteConfig.baseUrl}/blog`,
      },
    ],
  };

  const posts = HUB_PAGES.map((page) => ({
    slug: page.slug,
    metaTitle: page.metaTitle,
    metaDescription: page.metaDescription,
    kicker: page.kicker,
    readTime: page.readTime,
    updatedAt: page.updatedAt,
    heroImage: page.heroImage,
    heroAlt: page.heroAlt,
    filterKey: resolveFilterKey(page.slug),
  }));

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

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
                Blog
              </li>
            </ol>
          </nav>

          <h1
            className="font-serif font-bold tracking-tight text-zinc-900"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.12, textWrap: 'balance' }}
          >
            Production Blog &amp; Prop Currency Field Guides
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg">
            Technical notes for art departments, gaffers, and legal clearance teams covering 4K matte
            substrates, Bank of England compliance, and bundle budgeting.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <BlogIndexClient posts={posts} />
      </section>
    </>
  );
}
