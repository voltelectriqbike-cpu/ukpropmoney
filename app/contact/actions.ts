'use server';

import crypto from 'node:crypto';
import { sendZohoOrderEmail } from '@/lib/mail';
import { pushInboxMessage } from '@/lib/inbox-store';
import { DEFAULT_DELIVERY_ID, getDeliveryOptionById } from '@/lib/shipping';
import { DEFAULT_PAYMENT_METHOD_ID, getPaymentMethodById } from '@/lib/payment-methods';

export interface ContactFormState {
  status: 'idle' | 'success' | 'error';
  message: string;
  referenceId?: string;
  paymentMethodId?: string;
  smtpStatus?: 'sent' | 'awaiting_zoho_password' | 'smtp_error';
  smtpNote?: string;
  fieldErrors?: Partial<
    Record<
      'name' | 'email' | 'phone' | 'packTier' | 'deliveryMethod' | 'paymentMethod' | 'details',
      string
    >
  >;
}

const ALLOWED_PACK_TIERS = new Set([
  'bag-order',
  'single-wad',
  'director-trio',
  'art-dept-10',
  'studio-case-25',
  'vault-bulk-100',
  'bespoke-aged',
]);

export async function submitPropEnquiry(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  // Honeypot anti-spam check
  const companyWebsite = String(formData.get('company_website') ?? '').trim();
  if (companyWebsite.length > 0) {
    return {
      status: 'success',
      message: 'Enquiry logged.',
      referenceId: 'UKP-VERIFIED',
    };
  }

  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const phone = String(formData.get('phone') ?? '').trim();
  const productionName = String(formData.get('productionName') ?? '').trim();
  const packTier = String(formData.get('packTier') ?? '').trim();
  const rawDelivery = String(formData.get('deliveryMethod') ?? DEFAULT_DELIVERY_ID).trim();
  const rawPayment = String(formData.get('paymentMethod') ?? DEFAULT_PAYMENT_METHOD_ID).trim();
  const details = String(formData.get('details') ?? '').trim();
  const rawSource = String(formData.get('sourceForm') ?? '').trim();
  const sourceForm: 'contact-page' | 'bag-drawer' =
    rawSource === 'bag-drawer' ? 'bag-drawer' : 'contact-page';

  const fieldErrors: ContactFormState['fieldErrors'] = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = 'Please enter your full name (2–100 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email) || email.length > 160) {
    fieldErrors.email = 'Please enter a valid production or personal email address.';
  }

  if (phone.length > 0) {
    const cleanedPhone = phone.replace(/[\s\-()+]/g, '');
    if (cleanedPhone.length < 7 || cleanedPhone.length > 16 || !/^\d+$/.test(cleanedPhone)) {
      fieldErrors.phone = 'Enter a valid UK or international telephone number.';
    }
  }

  if (!ALLOWED_PACK_TIERS.has(packTier)) {
    fieldErrors.packTier = 'Please select a UK prop money pack or bespoke tier.';
  }

  const deliveryOption = getDeliveryOptionById(rawDelivery);
  if (!deliveryOption) {
    fieldErrors.deliveryMethod = 'Please select a valid delivery option.';
  }

  const paymentOption = getPaymentMethodById(rawPayment);
  if (!paymentOption) {
    fieldErrors.paymentMethod = 'Please select a valid payment method.';
  }

  if (details.length < 15 || details.length > 4000) {
    fieldErrors.details =
      'Please provide at least 15 characters describing your shoot dates, denominations, or delivery postcode.';
  }

  if (Object.keys(fieldErrors).length > 0 || !deliveryOption || !paymentOption) {
    return {
      status: 'error',
      message: 'Please correct the highlighted fields below before submitting.',
      fieldErrors,
    };
  }

  const suffix = crypto.randomInt(100000, 999999);
  const referenceId = `UKP-${suffix}`;

  const smtpResult = await sendZohoOrderEmail({
    referenceId,
    customerName: name,
    customerEmail: email,
    phone,
    productionName,
    packTier,
    deliveryLabel: deliveryOption.label,
    deliveryFeeFormatted: deliveryOption.feeFormatted,
    paymentLabel: paymentOption.label,
    details,
    sourceForm,
  });

  const deliverySummaryLine = `Delivery Method: ${deliveryOption.label} (${deliveryOption.feeFormatted})`;
  const paymentSummaryLine = `Payment Method: ${paymentOption.label}`;
  const enrichedBody = `${details}\n\n${deliverySummaryLine}\n${paymentSummaryLine}`;

  pushInboxMessage({
    id: crypto.randomUUID(),
    referenceId,
    to: smtpResult.toAddress,
    fromName: name,
    fromEmail: email,
    phone,
    productionName,
    packTier,
    deliveryLabel: `${deliveryOption.label} (${deliveryOption.feeFormatted})`,
    paymentLabel: paymentOption.label,
    subject: `${referenceId} — Order / Enquiry from ${name}`,
    bodyText: enrichedBody,
    sourceForm,
    smtpStatus: smtpResult.status,
    smtpNote: smtpResult.note,
    createdAt: new Date().toISOString(),
    read: false,
  });

  return {
    status: 'success',
    referenceId,
    paymentMethodId: paymentOption.id,
    smtpStatus: smtpResult.status,
    smtpNote: smtpResult.note,
    message: `Thank you, ${name}${productionName ? ` (${productionName})` : ''}. Your order ${referenceId} (${deliveryOption.label}, ${paymentOption.label}) has been routed to ${smtpResult.toAddress}. We will respond within two business hours.`,
  };
}
