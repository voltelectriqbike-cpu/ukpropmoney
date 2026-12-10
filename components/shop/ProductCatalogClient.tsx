'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { formatCurrency, type ProductCategory, type ShopProduct } from '@/lib/products';
import { useCart } from './CartProvider';

interface ProductCatalogClientProps {
  products: ShopProduct[];
}

type CategoryFilter = 'ALL' | ProductCategory;

const CATEGORY_FILTERS: Array<{ label: string; value: CategoryFilter }> = [
  { label: 'All Currencies', value: 'ALL' },
  { label: 'British Pounds (£)', value: 'British Pounds' },
  { label: 'Euro Bank Notes (€)', value: 'Euro Bank Notes' },
];

export function ProductCatalogClient({ products }: ProductCatalogClientProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('ALL');
  const [selectedVarByProduct, setSelectedVarByProduct] = useState<Record<string, string>>({});
  const { addItem } = useCart();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat === 'british-pounds') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveCategory('British Pounds');
    } else if (cat === 'euro-bank-notes') {
      setActiveCategory('Euro Bank Notes');
    }
  }, []);

  const filteredProducts =
    activeCategory === 'ALL'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter prop currency by category"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.value;
            const count =
              filter.value === 'ALL'
                ? products.length
                : products.filter((p) => p.category === filter.value).length;

            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(filter.value)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs tabular-nums text-slate-600">
          Showing {filteredProducts.length} of {products.length} products
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => {
          const activeVarId = selectedVarByProduct[product.id] ?? product.variations[0].id;
          const activeVar =
            product.variations.find((v) => v.id === activeVarId) ?? product.variations[0];

          return (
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
                  <span>{product.isBestSeller ? 'Best Seller' : 'In Stock'}</span>
                </div>

                <h2 className="mt-1.5 text-base font-semibold text-slate-900">
                  <Link
                    href={`/products/${product.slug}`}
                    className="hover:text-emerald-800 hover:underline underline-offset-4"
                  >
                    {product.name}
                  </Link>
                </h2>

                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                  {product.description}
                </p>

                <div className="mt-4 space-y-1.5">
                  <label
                    htmlFor={`pkg-${product.id}`}
                    className="block text-xs font-medium text-slate-700"
                  >
                    Package &amp; Bundle Value
                  </label>
                  <select
                    id={`pkg-${product.id}`}
                    value={activeVar.id}
                    onChange={(e) =>
                      setSelectedVarByProduct((prev) => ({
                        ...prev,
                        [product.id]: e.target.value,
                      }))
                    }
                    className="block min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                  >
                    {product.variations.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label} — {v.priceFormatted} ({v.yieldsWorth})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5 flex items-baseline justify-between border-t border-slate-100 pt-4">
                  <div>
                    <span className="font-mono text-lg font-bold tabular-nums text-slate-900">
                      {formatCurrency(activeVar.numericPrice, product.currency)}
                    </span>
                    <span className="ml-1.5 text-xs text-slate-500">
                      ({activeVar.yieldsWorth})
                    </span>
                  </div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline underline-offset-4"
                  >
                    <span>Specs</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      productId: product.id,
                      slug: product.slug,
                      name: product.name,
                      denomination: product.denomination,
                      currency: product.currency,
                      image: product.image,
                      variationId: activeVar.id,
                      variationLabel: activeVar.label,
                      unitPrice: activeVar.numericPrice,
                      yieldsWorth: activeVar.yieldsWorth,
                      noteCount: activeVar.noteCount,
                    })
                  }
                  className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                >
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Add to Bag ({formatCurrency(activeVar.numericPrice, product.currency)})
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
