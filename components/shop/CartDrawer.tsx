'use client';

import { useActionState, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  Coins,
  ExternalLink,
  Gift,
  Landmark,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from './CartProvider';
import { formatCurrency } from '@/lib/products';
import { siteConfig } from '@/config/site';
import {
  DEFAULT_DELIVERY_ID,
  DELIVERY_OPTIONS,
  getDeliveryOptionById,
  type DeliveryOptionId,
} from '@/lib/shipping';
import {
  DEFAULT_PAYMENT_METHOD_ID,
  PAYMENT_METHODS,
  getPaymentMethodById,
  type PaymentMethodId,
} from '@/lib/payment-methods';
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
      className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-yellow-600 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-yellow-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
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
  const [selectedDeliveryId, setSelectedDeliveryId] =
    useState<DeliveryOptionId>(DEFAULT_DELIVERY_ID);
  const [selectedPaymentId, setSelectedPaymentId] =
    useState<PaymentMethodId>(DEFAULT_PAYMENT_METHOD_ID);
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

  const selectedDelivery =
    getDeliveryOptionById(selectedDeliveryId) ?? DELIVERY_OPTIONS[0];
  const selectedPayment =
    getPaymentMethodById(selectedPaymentId) ?? PAYMENT_METHODS[0];

  const gbpTotalWithDelivery = subtotalsByCurrency.GBP + selectedDelivery.feeGbp;

  const totalParts: string[] = [];
  if (subtotalsByCurrency.GBP > 0) {
    totalParts.push(formatCurrency(subtotalsByCurrency.GBP, 'GBP'));
  }
  if (subtotalsByCurrency.EUR > 0) {
    totalParts.push(formatCurrency(subtotalsByCurrency.EUR, 'EUR'));
  }
  const combinedItemsSubtotal = totalParts.join(' + ');

  const grandTotalText =
    subtotalsByCurrency.EUR > 0
      ? `${formatCurrency(subtotalsByCurrency.EUR, 'EUR')} + ${formatCurrency(
          gbpTotalWithDelivery,
          'GBP'
        )}`
      : formatCurrency(gbpTotalWithDelivery, 'GBP');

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
    `\nItems Subtotal: ${combinedItemsSubtotal}` +
    `\nDelivery Fee (${selectedDelivery.label}): ${selectedDelivery.feeFormatted}` +
    `\nPayment Method: ${selectedPayment.label}` +
    `\nOrder Total Payable: ${grandTotalText}` +
    (postcodeNote.trim() ? `\nDelivery / Shoot Notes: ${postcodeNote.trim()}` : '');

  const drawerWhatsappHref = `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(
    `Hi UK Prop Money Dispatch Team, I would like to place an order via WhatsApp Direct Checkout:\n${bagOrderDetails}`
  )}`;

  const confirmationWhatsappHref = `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(
    `Hi UK Prop Money Dispatch Team, I have submitted order ${orderState.referenceId ?? ''} (${selectedDelivery.label} — ${selectedDelivery.feeFormatted}, Payment: ${selectedPayment.label}). Please confirm invoicing.`
  )}`;

  function renderDrawerPaymentIcon(id: PaymentMethodId) {
    if (id === 'whatsapp-direct') {
      return <MessageCircle className="h-3.5 w-3.5 shrink-0 text-yellow-800" aria-hidden="true" />;
    }
    if (id === 'bank-transfer') {
      return <Landmark className="h-3.5 w-3.5 shrink-0 text-yellow-800" aria-hidden="true" />;
    }
    if (id === 'cryptocurrency') {
      return <Coins className="h-3.5 w-3.5 shrink-0 text-yellow-800" aria-hidden="true" />;
    }
    return <Gift className="h-3.5 w-3.5 shrink-0 text-yellow-800" aria-hidden="true" />;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-900/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="fixed inset-0" onClick={closeDrawer} aria-hidden="true" />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <h2 id="cart-drawer-title" className="font-serif text-lg font-bold text-zinc-900">
            Production Order Bag
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close order bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderState.status === 'success' ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-yellow-200 bg-yellow-50/70 p-6 space-y-3"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-yellow-700" aria-hidden="true" />
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-zinc-900">
                    Order Sent to order@ukpropmoney.com
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-700">{orderState.message}</p>
                  {orderState.referenceId && (
                    <p className="font-mono text-xs font-semibold tabular-nums text-yellow-900">
                      Ref: {orderState.referenceId}
                    </p>
                  )}
                  {orderState.smtpNote && (
                    <p className="text-[11px] text-zinc-600">{orderState.smtpNote}</p>
                  )}
                  <div className="flex flex-col gap-2 pt-2">
                    <a
                      href={confirmationWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-yellow-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-yellow-800"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Complete on WhatsApp ({siteConfig.contact.whatsapp})</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <Link
                      href="/inbox"
                      onClick={closeDrawer}
                      className="inline-block text-xs font-semibold text-yellow-800 underline-offset-4 hover:underline"
                    >
                      Open Live Order Inbox →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-zinc-300" aria-hidden="true" />
              <p className="mt-4 text-base font-semibold text-zinc-900">Your order bag is empty</p>
              <p className="mt-1 max-w-xs text-sm text-zinc-600">
                Select a British Pound or Euro prop money bundle to add it to your production order.
              </p>
              <Link
                href="/products"
                onClick={closeDrawer}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-yellow-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-yellow-800"
              >
                Browse Prop Currency
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-zinc-200">
                {items.map((item) => (
                  <li key={`${item.productId}-${item.variationId}`} className="flex gap-4 py-4">
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 p-1.5">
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
                            className="text-sm font-semibold text-zinc-900 hover:text-yellow-800"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-zinc-600">
                            {item.variationLabel} · Yields {item.yieldsWorth}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.variationId)}
                          aria-label={`Remove ${item.name} (${item.variationLabel})`}
                          className="rounded p-1 text-zinc-400 transition-colors hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-zinc-200">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variationId, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-50"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums text-zinc-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variationId, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-50"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-mono text-sm font-semibold tabular-nums text-zinc-900">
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
                  className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4"
                >
                  <input type="hidden" name="sourceForm" value="bag-drawer" />
                  <input type="hidden" name="packTier" value="bag-order" />
                  <input type="hidden" name="deliveryMethod" value={selectedDelivery.id} />
                  <input type="hidden" name="paymentMethod" value={selectedPayment.id} />
                  <input type="hidden" name="details" value={bagOrderDetails} />

                  <h3 className="text-sm font-semibold text-zinc-900">
                    Checkout, Delivery &amp; Payment
                  </h3>

                  {orderState.status === 'error' && orderState.message && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {orderState.message}
                    </p>
                  )}

                  {/* Delivery Options */}
                  <fieldset className="space-y-2">
                    <legend className="block text-xs font-semibold text-zinc-800">
                      Select Delivery Option *
                    </legend>
                    <div className="space-y-2">
                      {DELIVERY_OPTIONS.map((option) => {
                        const isSelected = option.id === selectedDelivery.id;
                        return (
                          <label
                            key={option.id}
                            className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-xs transition-colors ${
                              isSelected
                                ? 'border-yellow-700 bg-yellow-50/70 ring-1 ring-yellow-700'
                                : 'border-zinc-300 bg-white hover:bg-zinc-50'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <input
                                type="radio"
                                name="drawer-delivery-choice"
                                value={option.id}
                                checked={isSelected}
                                onChange={() => setSelectedDeliveryId(option.id)}
                                className="h-4 w-4 accent-yellow-700"
                              />
                              <span className="font-medium text-zinc-900">{option.label}</span>
                            </span>
                            <span className="font-mono font-semibold tabular-nums text-yellow-900">
                              {option.feeFormatted}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Payment Methods */}
                  <fieldset className="space-y-2">
                    <legend className="block text-xs font-semibold text-zinc-800">
                      Select Payment Method *
                    </legend>
                    <div className="space-y-2">
                      {PAYMENT_METHODS.map((method) => {
                        const isSelected = method.id === selectedPayment.id;
                        return (
                          <label
                            key={method.id}
                            className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2.5 text-xs transition-colors ${
                              isSelected
                                ? 'border-yellow-700 bg-yellow-50/70 ring-1 ring-yellow-700'
                                : 'border-zinc-300 bg-white hover:bg-zinc-50'
                            }`}
                          >
                            <input
                              type="radio"
                              name="drawer-payment-choice"
                              value={method.id}
                              checked={isSelected}
                              onChange={() => setSelectedPaymentId(method.id)}
                              className="mt-0.5 h-4 w-4 shrink-0 accent-yellow-700"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-1">
                                <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-900">
                                  {renderDrawerPaymentIcon(method.id)}
                                  <span>{method.label}</span>
                                </span>
                                {method.highlight && (
                                  <span className="text-[10px] font-semibold uppercase tracking-wide text-yellow-800">
                                    {method.highlight}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-[11px] text-zinc-600">{method.description}</p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                    <p className="text-[11px] leading-relaxed text-zinc-600">
                      {selectedPayment.note}
                    </p>
                  </fieldset>

                  <div>
                    <label htmlFor="drawer-name" className="block text-xs font-semibold text-zinc-800">
                      Full Name *
                    </label>
                    <input
                      id="drawer-name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Hannah Pritchard"
                      className="mt-1 block min-h-[40px] w-full rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900"
                    />
                    {orderState.fieldErrors?.name && (
                      <p className="mt-1 text-[11px] text-red-700">{orderState.fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="drawer-email" className="block text-xs font-semibold text-zinc-800">
                      Email Address *
                    </label>
                    <input
                      id="drawer-email"
                      name="email"
                      type="email"
                      required
                      placeholder="props@production.co.uk"
                      className="mt-1 block min-h-[40px] w-full rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900"
                    />
                    {orderState.fieldErrors?.email && (
                      <p className="mt-1 text-[11px] text-red-700">{orderState.fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="drawer-phone" className="block text-xs font-semibold text-zinc-800">
                      Telephone (Optional)
                    </label>
                    <input
                      id="drawer-phone"
                      name="phone"
                      type="tel"
                      placeholder="+44 7700 900123"
                      className="mt-1 block min-h-[40px] w-full rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="drawer-postcode" className="block text-xs font-semibold text-zinc-800">
                      Delivery Address / Postcode &amp; Shoot Date
                    </label>
                    <input
                      id="drawer-postcode"
                      type="text"
                      value={postcodeNote}
                      onChange={(e) => setPostcodeNote(e.target.value)}
                      placeholder="e.g. SL0 0NH (Pinewood) — needed Friday"
                      className="mt-1 block min-h-[40px] w-full rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900"
                    />
                  </div>

                  {/* Checkout Breakdown with Delivery Fee */}
                  <div className="space-y-1.5 border-t border-zinc-200 pt-3 text-xs">
                    <div className="flex justify-between text-zinc-600">
                      <span>Items Subtotal</span>
                      <span className="font-mono tabular-nums text-zinc-900">
                        {combinedItemsSubtotal}
                      </span>
                    </div>
                    <div className="flex justify-between text-zinc-600">
                      <span>{selectedDelivery.label}</span>
                      <span className="font-mono tabular-nums text-zinc-900">
                        {selectedDelivery.feeFormatted}
                      </span>
                    </div>
                    <div className="flex justify-between text-zinc-600">
                      <span>Payment Method</span>
                      <span className="font-medium text-zinc-900">{selectedPayment.label}</span>
                    </div>
                    <div className="flex justify-between border-t border-zinc-200 pt-2 text-sm font-bold text-zinc-900">
                      <span>Total Payable</span>
                      <span className="font-mono tabular-nums text-yellow-900">
                        {grandTotalText}
                      </span>
                    </div>
                  </div>

                  {selectedPayment.id === 'whatsapp-direct' && (
                    <a
                      href={drawerWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-yellow-400 transition-colors hover:bg-zinc-800"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Instant WhatsApp Direct Checkout ({siteConfig.contact.whatsapp})</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="flex min-h-[42px] w-full items-center justify-center rounded-lg bg-yellow-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-yellow-800 disabled:opacity-60"
                  >
                    {isSending ? 'Sending Order...' : `Confirm & Send Order (${grandTotalText})`}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {items.length > 0 && orderState.status !== 'success' && (
          <div className="border-t border-zinc-200 bg-zinc-50 px-6 py-5 space-y-3">
            <div className="space-y-1.5">
              {subtotalsByCurrency.GBP > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-700">British Pounds Subtotal</span>
                  <span className="font-mono text-base font-bold tabular-nums text-zinc-900">
                    {formatCurrency(subtotalsByCurrency.GBP, 'GBP')}
                  </span>
                </div>
              )}
              {subtotalsByCurrency.EUR > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-700">Euro Banknotes Subtotal</span>
                  <span className="font-mono text-base font-bold tabular-nums text-zinc-900">
                    {formatCurrency(subtotalsByCurrency.EUR, 'EUR')}
                  </span>
                </div>
              )}
              {showInstantForm ? (
                <div className="flex items-center justify-between text-xs text-zinc-600">
                  <span>Selected Delivery Fee ({selectedDelivery.label})</span>
                  <span className="font-mono font-semibold tabular-nums text-zinc-900">
                    {selectedDelivery.feeFormatted}
                  </span>
                </div>
              ) : (
                <p className="text-xs text-zinc-600">
                  Shipping options will be updated during checkout.
                </p>
              )}
            </div>

            {!showInstantForm && (
              <button
                type="button"
                onClick={() => setShowInstantForm(true)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-yellow-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-yellow-800"
              >
                Proceed to Checkout &amp; Delivery
              </button>
            )}

            <Link
              href="/contact?from=bag"
              onClick={closeDrawer}
              className="flex min-h-[40px] w-full items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100"
            >
              Open Full Studio Checkout Form
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
