import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { SHOP_PRODUCTS } from '@/lib/products';
import { JsonLd } from '@/components/seo/JsonLd';
import { ProductCatalogClient } from '@/components/shop/ProductCatalogClient';

export const metadata: Metadata = {
  title: 'Prop Money Shop — British Pounds & Euro Banknotes',
  description:
    'Shop British Pounds (£5–£50) and Euro Bank Notes (€5–€500) prop money bundles. Double-sided polymer prop currency from 100 to 105,000 worth with UK dispatch.',
  alternates: {
    canonical: `${siteConfig.baseUrl}/products`,
  },
  openGraph: {
    title: `Prop Money Shop — British Pounds & Euro Banknotes | ${siteConfig.name}`,
    description:
      'Shop British Pounds (£5–£50) and Euro Bank Notes (€5–€500) prop money bundles. Double-sided polymer prop currency with tracked UK studio dispatch.',
    url: `${siteConfig.baseUrl}/products`,
    type: 'website',
  },
};

export default function ProductsPage() {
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
        name: 'Prop Money Shop',
        item: `${siteConfig.baseUrl}/products`,
      },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'British Pounds & Euro Banknotes Prop Money Catalogue',
    numberOfItems: SHOP_PRODUCTS.length,
    itemListElement: SHOP_PRODUCTS.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${siteConfig.baseUrl}/products/${product.slug}`,
      name: product.name,
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={itemListSchema} />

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
                Prop Money Shop
              </li>
            </ol>
          </nav>

          <p className="text-xs font-medium text-emerald-800">
            Shop Catalogue · British Pounds (£5–£50) &amp; Euro Bank Notes (€5–€500)
          </p>
          <h1
            className="mt-2 font-serif font-bold tracking-tight text-slate-900"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.12, textWrap: 'balance' }}
          >
            British Pounds &amp; Euro Prop Money Shop
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            Double-sided polymer prop currency bundles for film production, television, training
            simulations, and stage props. Choose from four tiered bundle values per denomination.
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <ProductCatalogClient products={SHOP_PRODUCTS} />
      </section>
    </>
  );
}
