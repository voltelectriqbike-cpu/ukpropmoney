import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ChevronRight, Star } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { getShopProductBySlug, SHOP_PRODUCTS } from '@/lib/products';
import { JsonLd } from '@/components/seo/JsonLd';
import { ProductPurchaseModule } from '@/components/shop/ProductPurchaseModule';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SHOP_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getShopProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  const canonicalUrl = `${siteConfig.baseUrl}/products/${product.slug}`;

  return {
    title: product.metaTitle,
    description: product.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${product.name} | ${siteConfig.name}`,
      description: product.metaDescription,
      url: canonicalUrl,
      type: 'website',
      images: [
        {
          url: `${siteConfig.baseUrl}${product.image}`,
          width: product.imageWidth,
          height: product.imageHeight,
          alt: product.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | ${siteConfig.name}`,
      description: product.metaDescription,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getShopProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const otherProducts = SHOP_PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  ).slice(0, 3);
  const productUrl = `${siteConfig.baseUrl}/products/${product.slug}`;
  const categoryQuery =
    product.category === 'Euro Bank Notes' ? 'euro-bank-notes' : 'british-pounds';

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
        name: product.category,
        item: `${siteConfig.baseUrl}/products?category=${categoryQuery}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: [`${siteConfig.baseUrl}${product.image}`],
    description: product.description,
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: siteConfig.name,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.ratingValue,
      reviewCount: product.reviewCount,
      bestRating: '5',
      worstRating: '1',
    },
    offers: {
      '@type': 'AggregateOffer',
      url: productUrl,
      priceCurrency: product.currency,
      lowPrice: '100.00',
      highPrice: '2666.67',
      offerCount: product.variations.length,
      offers: product.variations.map((v) => ({
        '@type': 'Offer',
        name: `${product.name} — ${v.label} (${v.yieldsWorth} worth)`,
        priceCurrency: product.currency,
        price: v.numericPrice.toFixed(2),
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        url: productUrl,
      })),
    },
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={productSchema} />

      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-600">
              <li>
                <Link href="/" className="transition-colors hover:text-emerald-800 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </li>
              <li>
                <Link
                  href={`/products?category=${categoryQuery}`}
                  className="transition-colors hover:text-emerald-800 hover:underline"
                >
                  {product.category}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </li>
              <li aria-current="page" className="text-slate-900">
                {product.name}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-6">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  width={product.imageWidth}
                  height={product.imageHeight}
                  priority
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h2 className="text-sm font-semibold text-slate-900">Product Specifications</h2>
                <dl className="mt-3 divide-y divide-slate-200 text-xs">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-500">{spec.label}</dt>
                      <dd className="text-right font-medium text-slate-900">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                <span className="text-emerald-800">{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.seriesLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-800">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                  {product.ratingValue} ({product.reviewCount} {product.reviewCount === 1 ? 'review' : 'reviews'})
                </span>
              </div>

              <h1
                className="mt-3 font-serif font-bold tracking-tight text-slate-900"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', lineHeight: 1.15, textWrap: 'balance' }}
              >
                {product.name}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {product.description}
              </p>
            </div>

            <ProductPurchaseModule product={product} />

            {/* Bundle Price Breakdown Table */}
            <div className="space-y-3">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                Bundle Value &amp; Pricing Tiers
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-900 text-white">
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Package Tier
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Price
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Bundle Face Value
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Prop Note Count
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {product.variations.map((v) => (
                      <tr key={v.id} className="hover:bg-slate-50">
                        <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                          {v.label}
                        </th>
                        <td className="px-4 py-3 font-mono font-semibold tabular-nums text-emerald-900">
                          {v.priceFormatted}
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-700">
                          {v.yieldsWorth} worth
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums text-slate-700">
                          {v.noteCount.toLocaleString('en-GB')} notes
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Other Denominations */}
        <section
          aria-labelledby="other-denominations-heading"
          className="mt-16 border-t border-slate-200 pt-12"
        >
          <div className="flex items-center justify-between gap-4">
            <h2
              id="other-denominations-heading"
              className="font-serif text-2xl font-bold text-slate-900"
            >
              Other {product.category} Denominations
            </h2>
            <Link
              href={`/products?category=${categoryQuery}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-800 hover:underline underline-offset-4"
            >
              <span>View all</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {otherProducts.map((rel) => (
              <Link
                key={rel.id}
                href={`/products/${rel.slug}`}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-700"
              >
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-50 p-1.5">
                  <Image
                    src={rel.image}
                    alt={rel.imageAlt}
                    width={rel.imageWidth}
                    height={rel.imageHeight}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{rel.name}</p>
                  <p className="mt-0.5 font-mono text-xs tabular-nums text-emerald-800">
                    From {rel.price} ({rel.originalPrice})
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </>
  );
}
