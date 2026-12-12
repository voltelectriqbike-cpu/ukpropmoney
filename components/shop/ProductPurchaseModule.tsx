'use client';

import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Check } from 'lucide-react';
import { formatCurrency, type ShopProduct } from '@/lib/products';
import { useCart } from './CartProvider';

interface ProductPurchaseModuleProps {
  product: ShopProduct;
}

export function ProductPurchaseModule({ product }: ProductPurchaseModuleProps) {
  const [selectedVariationId, setSelectedVariationId] = useState<string>(product.variations[0].id);
  const [quantity, setQuantity] = useState<number>(1);
  const { addItem } = useCart();

  const selectedVariation =
    product.variations.find((v) => v.id === selectedVariationId) ?? product.variations[0];

  const totalOrderPrice = selectedVariation.numericPrice * quantity;
  const totalNotes = selectedVariation.noteCount * quantity;

  return (
    <div className="space-y-6 rounded-xl border border-zinc-200 bg-white p-6 sm:p-8">
      <div>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold text-zinc-900">
            Select Package &amp; Bundle Value
          </h2>
          <span className="font-mono text-xs tabular-nums text-zinc-500">
            4 Options Available
          </span>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {product.variations.map((variation) => {
            const isSelected = variation.id === selectedVariation.id;
            return (
              <button
                key={variation.id}
                type="button"
                onClick={() => setSelectedVariationId(variation.id)}
                aria-pressed={isSelected}
                className={`flex flex-col justify-between rounded-lg border p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-yellow-700 bg-yellow-50/60 ring-1 ring-yellow-700'
                    : 'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-900">{variation.label}</span>
                  {variation.badge && (
                    <span className="text-[11px] font-semibold text-yellow-800">
                      {variation.badge}
                    </span>
                  )}
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <span className="font-mono text-base font-bold tabular-nums text-zinc-900">
                    {variation.priceFormatted}
                  </span>
                  <span className="text-xs text-zinc-600">
                    You get <strong className="text-zinc-900">{variation.yieldsWorth}</strong>
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] tabular-nums text-zinc-500">
                  {variation.noteCount.toLocaleString('en-GB')} × {product.denomination} prop notes
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Summary & Quantity Controls */}
      <div className="border-t border-zinc-200 pt-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-zinc-500">Selected Package Total</p>
            <p className="font-mono text-2xl font-bold tabular-nums text-zinc-900">
              {formatCurrency(totalOrderPrice, product.currency)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-zinc-600">
              Receiving{' '}
              <span className="font-semibold text-yellow-800">
                {selectedVariation.yieldsWorth} worth
              </span>{' '}
              per unit
            </p>
            <p className="font-mono text-xs tabular-nums text-zinc-500">
              {totalNotes.toLocaleString('en-GB')} notes total
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="inline-flex h-11 items-center justify-between rounded-lg border border-zinc-300 bg-white px-2 sm:w-32">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="flex h-8 w-8 items-center justify-center rounded text-zinc-700 hover:bg-zinc-100"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-mono text-sm font-semibold tabular-nums text-zinc-900">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              aria-label="Increase quantity"
              className="flex h-8 w-8 items-center justify-center rounded text-zinc-700 hover:bg-zinc-100"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              addItem(
                {
                  productId: product.id,
                  slug: product.slug,
                  name: product.name,
                  denomination: product.denomination,
                  currency: product.currency,
                  image: product.image,
                  variationId: selectedVariation.id,
                  variationLabel: selectedVariation.label,
                  unitPrice: selectedVariation.numericPrice,
                  yieldsWorth: selectedVariation.yieldsWorth,
                  noteCount: selectedVariation.noteCount,
                },
                quantity
              )
            }
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-yellow-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-yellow-800 whitespace-nowrap"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Add Package to Bag ({formatCurrency(totalOrderPrice, product.currency)})</span>
          </button>
        </div>
      </div>

      <ul className="space-y-2 border-t border-zinc-200 pt-4 text-xs text-zinc-600">
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
          <span>Double-sided printing on high-grade polymer paper stock</span>
        </li>
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 shrink-0 text-yellow-700" aria-hidden="true" />
          <span>Shipping options will be updated during checkout (Regular, 2-Day, Ultra Same Day &amp; International)</span>
        </li>
      </ul>
    </div>
  );
}
