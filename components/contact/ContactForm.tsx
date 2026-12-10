'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { submitPropEnquiry, type ContactFormState } from '@/app/contact/actions';
import { useCart } from '@/components/shop/CartProvider';
import { formatCurrency } from '@/lib/products';

const INITIAL_STATE: ContactFormState = {
  status: 'idle',
  message: '',
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitPropEnquiry, INITIAL_STATE);
  const { items, subtotalsByCurrency } = useCart();

  const totalSummaryParts: string[] = [];
  if (subtotalsByCurrency.GBP > 0) {
    totalSummaryParts.push(formatCurrency(subtotalsByCurrency.GBP, 'GBP'));
  }
  if (subtotalsByCurrency.EUR > 0) {
    totalSummaryParts.push(formatCurrency(subtotalsByCurrency.EUR, 'EUR'));
  }
  const combinedTotalLabel = totalSummaryParts.join(' + ');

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

  if (state.status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Enquiry Confirmed
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">{state.message}</p>
            {state.referenceId && (
              <p className="font-mono text-xs font-medium tabular-nums text-emerald-900">
                Reference: {state.referenceId}
              </p>
            )}
            {state.smtpNote && (
              <p className="text-xs text-slate-600">{state.smtpNote}</p>
            )}
            <div className="pt-2">
              <Link
                href="/inbox"
                className="inline-flex items-center text-xs font-semibold text-emerald-800 underline-offset-4 hover:underline"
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
          <label htmlFor="name" className="block text-sm font-semibold text-slate-900">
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
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
          />
          {state.fieldErrors?.name && (
            <p id="name-error" className="mt-1.5 text-xs font-medium text-red-700">
              {state.fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-slate-900">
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
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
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
          <label htmlFor="phone" className="block text-sm font-semibold text-slate-900">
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
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
          />
          {state.fieldErrors?.phone && (
            <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-700">
              {state.fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="productionName" className="block text-sm font-semibold text-slate-900">
            Production / Company Name
          </label>
          <input
            id="productionName"
            name="productionName"
            type="text"
            placeholder="e.g. Thames Drama Unit"
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="packTier" className="block text-sm font-semibold text-slate-900">
          UK Prop Money Pack or Service <span className="text-red-700">*</span>
        </label>
        <select
          id="packTier"
          name="packTier"
          defaultValue={items.length > 0 ? 'bag-order' : 'studio-case-25'}
          aria-invalid={Boolean(state.fieldErrors?.packTier)}
          aria-describedby={state.fieldErrors?.packTier ? 'packTier-error' : undefined}
          className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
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

      <div>
        <label htmlFor="details" className="block text-sm font-semibold text-slate-900">
          Denominations, Shoot Dates &amp; Delivery Postcode <span className="text-red-700">*</span>
        </label>
        <textarea
          id="details"
          name="details"
          rows={5}
          required
          defaultValue={bagSummaryText}
          placeholder="Tell us your preferred split (£5/£10/£20/£50), whether you need single-sided filler or double-sided cinema notes, and your UK delivery postcode."
          aria-invalid={Boolean(state.fieldErrors?.details)}
          aria-describedby={state.fieldErrors?.details ? 'details-error' : undefined}
          className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
        />
        {state.fieldErrors?.details && (
          <p id="details-error" className="mt-1.5 text-xs font-medium text-red-700">
            {state.fieldErrors.details}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          {isPending ? 'Submitting Enquiry...' : 'Submit Studio Enquiry'}
        </button>
        <p className="text-xs text-slate-500">
          Compliance certificate included with every order.
        </p>
      </div>
    </form>
  );
}
