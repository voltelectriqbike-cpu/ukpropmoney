'use client';

import { useActionState, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Landmark,
  Coins,
  Gift,
  ExternalLink,
} from 'lucide-react';
import { submitPropEnquiry, type ContactFormState } from '@/app/contact/actions';
import { useCart } from '@/components/shop/CartProvider';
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

const INITIAL_STATE: ContactFormState = {
  status: 'idle',
  message: '',
};

const PACK_TIER_PRICES_GBP: Record<string, number> = {
  'single-wad': 29,
  'director-trio': 78,
  'art-dept-10': 149,
  'studio-case-25': 245,
  'vault-bulk-100': 690,
  'bespoke-aged': 89,
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitPropEnquiry, INITIAL_STATE);
  const { items, subtotalsByCurrency } = useCart();

  const [selectedPackTier, setSelectedPackTier] = useState<string>(
    items.length > 0 ? 'bag-order' : 'studio-case-25'
  );
  const [selectedDeliveryId, setSelectedDeliveryId] =
    useState<DeliveryOptionId>(DEFAULT_DELIVERY_ID);
  const [selectedPaymentId, setSelectedPaymentId] =
    useState<PaymentMethodId>(DEFAULT_PAYMENT_METHOD_ID);

  const selectedDelivery =
    getDeliveryOptionById(selectedDeliveryId) ?? DELIVERY_OPTIONS[0];
  const selectedPayment =
    getPaymentMethodById(selectedPaymentId) ?? PAYMENT_METHODS[0];

  const totalSummaryParts: string[] = [];
  if (subtotalsByCurrency.GBP > 0) {
    totalSummaryParts.push(formatCurrency(subtotalsByCurrency.GBP, 'GBP'));
  }
  if (subtotalsByCurrency.EUR > 0) {
    totalSummaryParts.push(formatCurrency(subtotalsByCurrency.EUR, 'EUR'));
  }
  const combinedTotalLabel = totalSummaryParts.join(' + ');

  const effectivePackTier = items.length > 0 ? selectedPackTier : selectedPackTier === 'bag-order' ? 'studio-case-25' : selectedPackTier;
  const isBagSelected = effectivePackTier === 'bag-order' && items.length > 0;
  const standalonePackPrice = PACK_TIER_PRICES_GBP[effectivePackTier] ?? 245;

  const estimatedGbpTotal = isBagSelected
    ? subtotalsByCurrency.GBP + selectedDelivery.feeGbp
    : standalonePackPrice + selectedDelivery.feeGbp;

  const estimatedTotalLabel =
    isBagSelected && subtotalsByCurrency.EUR > 0
      ? `${formatCurrency(subtotalsByCurrency.EUR, 'EUR')} + ${formatCurrency(estimatedGbpTotal, 'GBP')}`
      : formatCurrency(estimatedGbpTotal, 'GBP');

  const bagSummaryText =
    items.length > 0
      ? `Selected Bag Items (${combinedTotalLabel}):\n` +
        items
          .map(
            (i) =>
              `- ${i.quantity}x ${i.name} (${i.variationLabel}, yields ${i.yieldsWorth}) — ${formatCurrency(
                i.unitPrice * i.quantity,
                i.currency
              )}`
          )
          .join('\n')
      : '';

  const confirmationWhatsappHref = `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(
    `Hi UK Prop Money Dispatch Team, I have submitted order ${state.referenceId ?? ''} (${selectedDelivery.label} — ${selectedDelivery.feeFormatted}, Payment: ${selectedPayment.label}, Total: ${estimatedTotalLabel}). Please confirm invoicing.`
  )}`;

  const directBagWhatsappHref = `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(
    `Hi UK Prop Money Dispatch Team, I would like to place an order via WhatsApp Direct Checkout:\n${
      bagSummaryText || `Selected Pack: ${effectivePackTier} (${formatCurrency(standalonePackPrice, 'GBP')})`
    }\nDelivery: ${selectedDelivery.label} (${selectedDelivery.feeFormatted})\nTotal Payable: ${estimatedTotalLabel}`
  )}`;

  function renderPaymentIcon(id: PaymentMethodId) {
    if (id === 'whatsapp-direct') return <MessageCircle className="h-4 w-4 shrink-0 text-yellow-800" aria-hidden="true" />;
    if (id === 'bank-transfer') return <Landmark className="h-4 w-4 shrink-0 text-yellow-800" aria-hidden="true" />;
    if (id === 'cryptocurrency') return <Coins className="h-4 w-4 shrink-0 text-yellow-800" aria-hidden="true" />;
    return <Gift className="h-4 w-4 shrink-0 text-yellow-800" aria-hidden="true" />;
  }

  if (state.status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-yellow-200 bg-yellow-50/70 p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-yellow-700" aria-hidden="true" />
          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-zinc-900">
              Enquiry Confirmed
            </h2>
            <p className="text-sm leading-relaxed text-zinc-700 sm:text-base">{state.message}</p>
            {state.referenceId && (
              <p className="font-mono text-xs font-medium tabular-nums text-yellow-900">
                Reference: {state.referenceId}
              </p>
            )}
            {state.smtpNote && (
              <p className="text-xs text-zinc-600">{state.smtpNote}</p>
            )}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={confirmationWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-yellow-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-yellow-800"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Complete on WhatsApp ({siteConfig.contact.whatsapp})</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/inbox"
                className="inline-flex items-center text-xs font-semibold text-yellow-800 underline-offset-4 hover:underline"
              >
                View in Live Order Inbox →
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-6">
      <input type="hidden" name="sourceForm" value="contact-page" />
      {state.status === 'error' && state.message && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{state.message}</span>
        </div>
      )}

      {/* Honeypot field hidden from screen readers and keyboard users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this blank</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-zinc-900">
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Hannah Pritchard"
            aria-invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={state.fieldErrors?.name ? 'name-error' : undefined}
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-700/20"
          />
          {state.fieldErrors?.name && (
            <p id="name-error" className="mt-1.5 text-xs font-medium text-red-700">
              {state.fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-zinc-900">
            Work or Production Email <span className="text-red-700">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="props@production.co.uk"
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={state.fieldErrors?.email ? 'email-error' : undefined}
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-700/20"
          />
          {state.fieldErrors?.email && (
            <p id="email-error" className="mt-1.5 text-xs font-medium text-red-700">
              {state.fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-zinc-900">
            Telephone (Optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+44 7700 900123"
            aria-invalid={Boolean(state.fieldErrors?.phone)}
            aria-describedby={state.fieldErrors?.phone ? 'phone-error' : undefined}
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-700/20"
          />
          {state.fieldErrors?.phone && (
            <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-700">
              {state.fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="productionName" className="block text-sm font-semibold text-zinc-900">
            Production / Company Name
          </label>
          <input
            id="productionName"
            name="productionName"
            type="text"
            placeholder="e.g. Thames Drama Unit"
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-700/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="packTier" className="block text-sm font-semibold text-zinc-900">
          UK Prop Money Pack or Service <span className="text-red-700">*</span>
        </label>
        <select
          id="packTier"
          name="packTier"
          value={effectivePackTier}
          onChange={(e) => setSelectedPackTier(e.target.value)}
          aria-invalid={Boolean(state.fieldErrors?.packTier)}
          aria-describedby={state.fieldErrors?.packTier ? 'packTier-error' : undefined}
          className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-700/20"
        >
          {items.length > 0 && (
            <option value="bag-order">
              Current Order Bag ({items.reduce((s, i) => s + i.quantity, 0)} items — {combinedTotalLabel})
            </option>
          )}
          <option value="single-wad">Single Wad — 100 Notes (£29.00)</option>
          <option value="director-trio">Director Trio — 300 Mixed Notes (£78.00)</option>
          <option value="art-dept-10">Art Dept 10-Pack — 1,000 Notes (£149.00)</option>
          <option value="studio-case-25">Studio Case Kit — 2,500 Notes + Case (£245.00)</option>
          <option value="vault-bulk-100">Vault Bulk Pallet — 10,000 Notes (£690.00)</option>
          <option value="bespoke-aged">Bespoke Aged / Custom Print Run (From £89.00)</option>
        </select>
        {state.fieldErrors?.packTier && (
          <p id="packTier-error" className="mt-1.5 text-xs font-medium text-red-700">
            {state.fieldErrors.packTier}
          </p>
        )}
      </div>

      {/* Delivery Options & Fee Selection */}
      <fieldset className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <legend className="text-sm font-semibold text-zinc-900">
            Delivery Method &amp; Fee <span className="text-red-700">*</span>
          </legend>
          <span className="text-xs text-zinc-500">
            Shipping options will be updated during checkout.
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {DELIVERY_OPTIONS.map((option) => {
            const isSelected = option.id === selectedDelivery.id;
            return (
              <label
                key={option.id}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-sm transition-colors ${
                  isSelected
                    ? 'border-yellow-700 bg-yellow-50/70 ring-1 ring-yellow-700'
                    : 'border-zinc-300 bg-white hover:bg-zinc-50'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="deliveryMethod"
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
        {state.fieldErrors?.deliveryMethod && (
          <p className="text-xs font-medium text-red-700">{state.fieldErrors.deliveryMethod}</p>
        )}
      </fieldset>

      {/* Payment Methods */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-zinc-900">
          Payment Method <span className="text-red-700">*</span>
        </legend>

        <div className="grid gap-3 sm:grid-cols-2">
          {PAYMENT_METHODS.map((method) => {
            const isSelected = method.id === selectedPayment.id;
            return (
              <label
                key={method.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-3 text-sm transition-colors ${
                  isSelected
                    ? 'border-yellow-700 bg-yellow-50/70 ring-1 ring-yellow-700'
                    : 'border-zinc-300 bg-white hover:bg-zinc-50'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={isSelected}
                  onChange={() => setSelectedPaymentId(method.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-yellow-700"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-900">
                      {renderPaymentIcon(method.id)}
                      <span>{method.label}</span>
                    </span>
                    {method.highlight && (
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-yellow-800">
                        {method.highlight}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-zinc-600">{method.description}</p>
                </div>
              </label>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-700">
          <span>{selectedPayment.note}</span>
          {selectedPayment.id === 'whatsapp-direct' && (
            <a
              href={directBagWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-yellow-800 underline underline-offset-4 hover:text-yellow-900 whitespace-nowrap shrink-0"
            >
              <span>Open WhatsApp Chat ({siteConfig.contact.whatsapp})</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
        {state.fieldErrors?.paymentMethod && (
          <p className="text-xs font-medium text-red-700">{state.fieldErrors.paymentMethod}</p>
        )}
      </fieldset>

      <div>
        <label htmlFor="details" className="block text-sm font-semibold text-zinc-900">
          Denominations, Shoot Dates &amp; Delivery Postcode <span className="text-red-700">*</span>
        </label>
        <textarea
          id="details"
          name="details"
          rows={5}
          required
          defaultValue={bagSummaryText}
          placeholder="Tell us your preferred split (£5/£10/£20/£50), whether you need single-sided filler or double-sided cinema notes, and your UK or international delivery address."
          aria-invalid={Boolean(state.fieldErrors?.details)}
          aria-describedby={state.fieldErrors?.details ? 'details-error' : undefined}
          className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-700/20"
        />
        {state.fieldErrors?.details && (
          <p id="details-error" className="mt-1.5 text-xs font-medium text-red-700">
            {state.fieldErrors.details}
          </p>
        )}
      </div>

      {/* Live Order & Delivery Fee Summary */}
      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm space-y-2">
        <div className="flex justify-between text-zinc-600">
          <span>{isBagSelected ? 'Bag Items Subtotal' : 'Selected Pack Base'}</span>
          <span className="font-mono font-medium tabular-nums text-zinc-900">
            {isBagSelected ? combinedTotalLabel : formatCurrency(standalonePackPrice, 'GBP')}
          </span>
        </div>
        <div className="flex justify-between text-zinc-600">
          <span>{selectedDelivery.label}</span>
          <span className="font-mono font-medium tabular-nums text-zinc-900">
            {selectedDelivery.feeFormatted}
          </span>
        </div>
        <div className="flex justify-between text-zinc-600">
          <span>Payment Method</span>
          <span className="font-medium text-zinc-900">{selectedPayment.label}</span>
        </div>
        <div className="flex justify-between border-t border-zinc-200 pt-2 font-bold text-zinc-900">
          <span>Total Including Delivery</span>
          <span className="font-mono text-base tabular-nums text-yellow-900">
            {estimatedTotalLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-yellow-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-yellow-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-700"
        >
          {isPending ? 'Submitting Enquiry...' : `Submit Studio Order (${estimatedTotalLabel})`}
        </button>
        <p className="text-xs text-zinc-500">
          Compliance certificate included with every order.
        </p>
      </div>
    </form>
  );
}
