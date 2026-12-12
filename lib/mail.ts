import nodemailer from 'nodemailer';

export interface ZohoOrderEmailInput {
  referenceId: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  productionName: string;
  packTier: string;
  deliveryLabel: string;
  deliveryFeeFormatted: string;
  paymentLabel: string;
  details: string;
  sourceForm: 'contact-page' | 'bag-drawer';
}

export interface ZohoSendResult {
  status: 'sent' | 'awaiting_zoho_password' | 'smtp_error';
  note: string;
  toAddress: string;
}

const DEFAULT_ORDER_EMAIL = 'order@ukpropmoney.com';

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isZohoSmtpConfigured(): boolean {
  return Boolean(process.env.ZOHO_SMTP_PASS && process.env.ZOHO_SMTP_PASS.trim().length > 0);
}

export function getZohoOrderRecipient(): string {
  return process.env.ZOHO_ORDER_TO_EMAIL?.trim() || DEFAULT_ORDER_EMAIL;
}

export async function sendZohoOrderEmail(input: ZohoOrderEmailInput): Promise<ZohoSendResult> {
  const smtpUser = process.env.ZOHO_SMTP_USER?.trim() || DEFAULT_ORDER_EMAIL;
  const smtpPass = process.env.ZOHO_SMTP_PASS?.trim() || '';
  const smtpHost = process.env.ZOHO_SMTP_HOST?.trim() || 'smtp.zoho.eu';
  const smtpPort = Number(process.env.ZOHO_SMTP_PORT || 465);
  const toAddress = getZohoOrderRecipient();

  if (!smtpPass) {
    return {
      status: 'awaiting_zoho_password',
      toAddress,
      note: 'Captured in live app inbox. Set ZOHO_SMTP_PASS in Secrets to also deliver via Zoho Mail SMTP.',
    };
  }

  const cleanName = sanitizeHeaderValue(input.customerName);
  const cleanEmail = sanitizeHeaderValue(input.customerEmail);
  const cleanProduction = sanitizeHeaderValue(input.productionName);
  const cleanPackTier = sanitizeHeaderValue(input.packTier);
  const cleanDelivery = sanitizeHeaderValue(`${input.deliveryLabel} — ${input.deliveryFeeFormatted}`);
  const cleanPayment = sanitizeHeaderValue(input.paymentLabel);
  const cleanPhone = sanitizeHeaderValue(input.phone);

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: Number.isFinite(smtpPort) ? smtpPort : 465,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const subject = `[UK Prop Money] ${input.referenceId} — Order / Enquiry from ${cleanName}`;

  const textBody = [
    `Reference: ${input.referenceId}`,
    `Source: ${input.sourceForm === 'bag-drawer' ? 'Production Order Bag' : 'Studio Contact Form'}`,
    `Name: ${cleanName}`,
    `Email: ${cleanEmail}`,
    `Phone: ${cleanPhone || 'Not provided'}`,
    `Production / Company: ${cleanProduction || 'Not provided'}`,
    `Selected Pack / Tier: ${cleanPackTier}`,
    `Delivery Option & Fee: ${cleanDelivery}`,
    `Payment Method: ${cleanPayment}`,
    '',
    'Order / Enquiry Details:',
    input.details,
  ].join('\n');

  const htmlBody = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;color:#0f172a;line-height:1.5;">
      <h2 style="margin:0 0 12px;color:#854d0e;">New UK Prop Money Enquiry (${escapeHtml(input.referenceId)})</h2>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;font-size:14px;">
        <tr><td style="padding:6px 0;color:#475569;width:160px;">Source</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(input.sourceForm)}</td></tr>
        <tr><td style="padding:6px 0;color:#475569;">Customer Name</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(cleanName)}</td></tr>
        <tr><td style="padding:6px 0;color:#475569;">Customer Email</td><td style="padding:6px 0;">${escapeHtml(cleanEmail)}</td></tr>
        <tr><td style="padding:6px 0;color:#475569;">Telephone</td><td style="padding:6px 0;">${escapeHtml(cleanPhone || 'Not provided')}</td></tr>
        <tr><td style="padding:6px 0;color:#475569;">Production</td><td style="padding:6px 0;">${escapeHtml(cleanProduction || 'Not provided')}</td></tr>
        <tr><td style="padding:6px 0;color:#475569;">Pack Tier</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(cleanPackTier)}</td></tr>
        <tr><td style="padding:6px 0;color:#475569;">Delivery &amp; Fee</td><td style="padding:6px 0;font-weight:600;color:#854d0e;">${escapeHtml(cleanDelivery)}</td></tr>
        <tr><td style="padding:6px 0;color:#475569;">Payment Method</td><td style="padding:6px 0;font-weight:600;color:#18181b;">${escapeHtml(cleanPayment)}</td></tr>
      </table>
      <div style="padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;white-space:pre-wrap;font-size:14px;">${escapeHtml(input.details)}</div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"UK Prop Money" <${smtpUser}>`,
      to: toAddress,
      replyTo: cleanEmail,
      subject,
      text: textBody,
      html: htmlBody,
    });

    // Best-effort confirmation copy to customer
    try {
      await transporter.sendMail({
        from: `"UK Prop Money" <${smtpUser}>`,
        to: cleanEmail,
        replyTo: toAddress,
        subject: `Order Enquiry Confirmed (${input.referenceId}) — UK Prop Money`,
        text: `Hello ${cleanName},\n\nWe have received your UK Prop Money enquiry (${input.referenceId}). Our London dispatch desk will respond within two business hours.\n\nSummary:\n${input.details}\n\nUK Prop Money\n${toAddress}`,
      });
    } catch {
      // Do not fail primary dispatch if customer confirmation cannot be delivered
    }

    return {
      status: 'sent',
      toAddress,
      note: `Delivered via Zoho Mail SMTP (${smtpHost}) to ${toAddress}.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'SMTP delivery failed';
    return {
      status: 'smtp_error',
      toAddress,
      note: `Saved in live app inbox; Zoho SMTP returned: ${msg}`,
    };
  }
}
