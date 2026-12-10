'use client';

import { useActionState, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from './CartProvider';
import { formatCurrency } from '@/lib/products';
import { submitPropEnquiry, type ContactFormState } from '@/app/contact/actions';

const INITIAL_ORDER_STATE: ContactFormState = {
  status: 'idle',
  message: '',
};

export function CartBagButton() {
  const { totalItems, openDrawer } = useCart();

  return (
    <button
      type="button"
      onClick={openDrawer}
      aria-label={`Open shopping bag, ${totalItems} items`}
      className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
    >
      <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Bag</span>
      <span className="font-mono text-xs tabular-nums">({totalItems})</span>
    </button>
  );
}

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    subtotalsByCurrency,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [showInstantForm, setShowInstantForm] = useState(false);
  const [postcodeNote, setPostcodeNote] = useState('');
  const [orderState, orderAction, isSending] = useActionState(
    submitPropEnquiry,
    INITIAL_ORDER_STATE
  );

  useEffect(() => {
    if (orderState.status === 'success') {
      clearCart();
    }
  }, [orderState.status, clearCart]);

  if (!isDrawerOpen) return null;

  const totalParts: string[] = [];
  if (subtotalsByCurrency.GBP > 0) {
    totalParts.push(formatCurrency(subtotalsByCurrency.GBP, 'GBP'));
  }
  if (subtotalsByCurrency.EUR > 0) {
    totalParts.push(formatCurrency(subtotalsByCurrency.EUR, 'EUR'));
  }
  const combinedTotalLabel = totalParts.join(' + ');

  const bagOrderDetails =
    items
      .map(
        (i) =>
          `- ${i.quantity}x ${i.name} (${i.variationLabel}, yields ${i.yieldsWorth}) — ${formatCurrency(
            i.unitPrice * i.quantity,
            i.currency
          )}`
      )
      .join('\n') +
    `\nTotals: ${combinedTotalLabel}` +
    (postcodeNote.trim() ? `\nDelivery / Shoot Notes: ${postcodeNote.trim()}` : '');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="fixed inset-0" onClick={closeDrawer} aria-hidden="true" />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 id="cart-drawer-title" className="font-serif text-lg font-bold text-slate-900">
            Production Order Bag
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close order bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderState.status === 'success' ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-3"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-slate-900">
                    Order Sent to order@ukpropmoney.com
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-700">{orderState.message}</p>
                  {orderState.referenceId && (
                    <p className="font-mono text-xs font-semibold tabular-nums text-emerald-900">
                      Ref: {orderState.referenceId}
                    </p>
                  )}
                  {orderState.smtpNote && (
                    <p className="text-[11px] text-slate-600">{orderState.smtpNote}</p>
                  )}
                  <Link
                    href="/inbox"
                    onClick={closeDrawer}
                    className="inline-block pt-1 text-xs font-semibold text-emerald-800 underline-offset-4 hover:underline"
                  >
                    Open Live Order Inbox →
                  </Link>
                </div>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-slate-300" aria-hidden="true" />
              <p className="mt-4 text-base font-semibold text-slate-900">Your order bag is empty</p>
              <p className="mt-1 max-w-xs text-sm text-slate-600">
                Select a British Pound or Euro prop money bundle to add it to your production order.
              </p>
              <Link
                href="/products"
                onClick={closeDrawer}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                Browse Prop Currency
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-slate-200">
                {items.map((item) => (
                  <li key={`${item.productId}-${item.variationId}`} className="flex gap-4 py-4">
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-1.5">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={160}
                        height={120}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeDrawer}
                            className="text-sm font-semibold text-slate-900 hover:text-emerald-800"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-slate-600">
                            {item.variationLabel} · Yields {item.yieldsWorth}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.variationId)}
                          aria-label={`Remove ${item.name} (${item.variationLabel})`}
                          className="rounded p-1 text-slate-400 transition-colors hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-slate-200">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variationId, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 items-center justify-center text-slate-700 hover:bg-slate-50"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variationId, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 items-center justify-center text-slate-700 hover:bg-slate-50"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                          {formatCurrency(item.unitPrice * item.quantity, item.currency)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {showInstantForm && (
                <form
                  action={orderAction}
                  noValidate
                  className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <input type="hidden" name="sourceForm" value="bag-drawer" />
                  <input type="hidden" name="packTier" value="bag-order" />
                  <input type="hidden" name="details" value={bagOrderDetails} />

                  <h3 className="text-sm font-semibold text-slate-900">
                    Instant Order Dispatch to order@ukpropmoney.com
                  </h3>

                  {orderState.status === 'error' && orderState.message && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {orderState.message}
                    </p>
                  )}

                  <div>
                    <label htmlFor="drawer-name" className="block text-xs font-semibold text-slate-800">
                      Full Name *
                    </label>
                    <input
                      id="drawer-name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Hannah Pritchard"
                      className="mt-1 block min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                    />
                    {orderState.fieldErrors?.name && (
                      <p className="mt-1 text-[11px] text-red-700">{orderState.fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="drawer-email" className="block text-xs font-semibold text-slate-800">
                      Email Address *
                    </label>
                    <input
                      id="drawer-email"
                      name="email"
                      type="email"
                      required
                      placeholder="props@production.co.uk"
                      className="mt-1 block min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                    />
                    {orderState.fieldErrors?.email && (
                      <p className="mt-1 text-[11px] text-red-700">{orderState.fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="drawer-phone" className="block text-xs font-semibold text-slate-800">
                      Telephone (Optional)
                    </label>
                    <input
                      id="drawer-phone"
                      name="phone"
                      type="tel"
                      placeholder="+44 7700 900123"
                      className="mt-1 block min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="drawer-postcode" className="block text-xs font-semibold text-slate-800">
                      Delivery Postcode &amp; Shoot Date
                    </label>
                    <input
                      id="drawer-postcode"
                      type="text"
                      value={postcodeNote}
                      onChange={(e) => setPostcodeNote(e.target.value)}
                      placeholder="e.g. SL0 0NH (Pinewood) — needed Friday"
                      className="mt-1 block min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="flex min-h-[42px] w-full items-center justify-center rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:opacity-60"
                  >
                    {isSending ? 'Sending to Zoho Mail...' : 'Send Order Now'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {items.length > 0 && orderState.status !== 'success' && (
          <div className="border-t border-slate-200 bg-slate-50 px-6 py-5 space-y-3">
            <div className="space-y-1.5">
              {subtotalsByCurrency.GBP > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">British Pounds Subtotal</span>
                  <span className="font-mono text-base font-bold tabular-nums text-slate-900">
                    {formatCurrency(subtotalsByCurrency.GBP, 'GBP')}
                  </span>
                </div>
              )}
              {subtotalsByCurrency.EUR > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">Euro Banknotes Subtotal</span>
                  <span className="font-mono text-base font-bold tabular-nums text-slate-900">
                    {formatCurrency(subtotalsByCurrency.EUR, 'EUR')}
                  </span>
                </div>
              )}
            </div>

            {!showInstantForm && (
              <button
                type="button"
                onClick={() => setShowInstantForm(true)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                Send Order Instantly
              </button>
            )}

            <Link
              href="/contact?from=bag"
              onClick={closeDrawer}
              className="flex min-h-[40px] w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
            >
              Open Full Studio Contact Form
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
