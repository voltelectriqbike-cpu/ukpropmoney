import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { getHubPageBySlug, getRelatedHubPages, HUB_PAGES } from '@/lib/prop-data';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqAccordion } from '@/components/ui/FaqAccordion';

interface HubPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return HUB_PAGES.map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({ params }: HubPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getHubPageBySlug(slug);

  if (!page) {
    return {
      title: 'Page Not Found',
    };
  }

  const canonicalUrl = `${siteConfig.baseUrl}/${page.slug}`;

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${page.metaTitle} | ${siteConfig.name}`,
      description: page.metaDescription,
      url: canonicalUrl,
      type: 'article',
      publishedTime: page.publishedAt,
      modifiedTime: page.updatedAt,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${page.metaTitle} | ${siteConfig.name}`,
      description: page.metaDescription,
    },
  };
}

export default async function PillarHubPage({ params }: HubPageProps) {
  const { slug } = await params;
  const page = getHubPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const relatedPages = getRelatedHubPages(page.relatedSlugs);
  const pageUrl = `${siteConfig.baseUrl}/${page.slug}`;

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
        name: page.metaTitle,
        item: pageUrl,
      },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.h1,
    description: page.metaDescription,
    datePublished: page.publishedAt,
    dateModified: page.updatedAt,
    author: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      url: siteConfig.baseUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.baseUrl,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((item) => ({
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
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />

      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
          {/* Visual Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-600">
              <li>
                <Link href="/" className="transition-colors hover:text-emerald-800 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </li>
              <li aria-current="page" className="text-slate-900">
                {page.metaTitle}
              </li>
            </ol>
          </nav>

          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                <span className="text-emerald-800">{page.kicker}</span>
                <span aria-hidden="true">·</span>
                <span>Updated {page.updatedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{page.readTime}</span>
              </div>
              <h1
                className="mt-3 font-serif font-bold tracking-tight text-slate-900"
                style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.12, textWrap: 'balance' }}
              >
                {page.h1}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                {page.lead}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                >
                  <span>Request Production Pack</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/prop-money-packs-pricing"
                  className="text-sm font-semibold text-slate-800 underline-offset-4 hover:text-emerald-800 hover:underline whitespace-nowrap"
                >
                  View pack pricing
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[240px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
                <Image
                  src={page.heroImage}
                  alt={page.heroAlt}
                  width={960}
                  height={720}
                  priority
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Article + Sticky Table of Contents */}
      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4" aria-label="Table of Contents">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-sm font-semibold tracking-wide text-slate-900">
                  On this page
                </h2>
                <nav aria-label="Section navigation" className="mt-4">
                  <ol className="space-y-2.5 text-sm">
                    {page.sections.map((section, idx) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="flex items-start gap-2 text-slate-700 transition-colors hover:text-emerald-800 hover:underline underline-offset-4"
                        >
                          <span className="font-mono text-xs tabular-nums text-emerald-800 pt-0.5">
                            0{idx + 1}.
                          </span>
                          <span>{section.heading}</span>
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="#hub-faq"
                        className="flex items-start gap-2 text-slate-700 transition-colors hover:text-emerald-800 hover:underline underline-offset-4"
                      >
                        <span className="font-mono text-xs tabular-nums text-emerald-800 pt-0.5">
                          0{page.sections.length + 1}.
                        </span>
                        <span>Frequently Asked Questions</span>
                      </a>
                    </li>
                  </ol>
                </nav>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h2 className="text-sm font-semibold text-slate-900">
                  Urgent Studio Shoot?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Same-day runner dispatch across Greater London, Pinewood, and Leavesden for
                  orders confirmed before 14:00 GMT.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Contact Dispatch Desk
                </Link>
              </div>
            </div>
          </aside>

          <article className="lg:col-span-8 space-y-12">
            {page.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                <h2 className="font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-base leading-relaxed text-slate-700">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2.5 border-t border-slate-200 pl-5 pt-4 text-sm leading-relaxed text-slate-700 marker:text-emerald-700 sm:text-base">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-900 text-white">
                          {section.table.headers.map((header) => (
                            <th key={header} scope="col" className="px-4 py-3 font-semibold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-50">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${
                                  cIdx === 0
                                    ? 'font-semibold text-slate-900'
                                    : 'font-mono text-xs tabular-nums text-slate-700 sm:text-sm'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {/* Hub FAQs */}
            <section id="hub-faq" className="scroll-mt-24 border-t border-slate-200 pt-10">
              <h2 className="mb-6 font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={page.faqs} idPrefix={`hub-${page.slug}`} />
            </section>

            {/* Contextual Internal Links */}
            <section
              aria-labelledby="related-guides-heading"
              className="border-t border-slate-200 pt-10"
            >
              <h2
                id="related-guides-heading"
                className="font-serif text-2xl font-bold tracking-tight text-slate-900"
              >
                Related UK Prop Money Guides
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {relatedPages.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/${rel.slug}`}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-emerald-700 hover:bg-white"
                  >
                    <div>
                      <p className="text-xs font-medium text-emerald-800">{rel.readTime}</p>
                      <h3 className="mt-1.5 text-sm font-semibold text-slate-900">
                        {rel.metaTitle}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                      <span>Read guide</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}
