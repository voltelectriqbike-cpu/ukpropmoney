export type PaymentMethodId =
  | 'whatsapp-direct'
  | 'bank-transfer'
  | 'cryptocurrency'
  | 'gift-card';

export interface PaymentMethodOption {
  id: PaymentMethodId;
  label: string;
  description: string;
  highlight?: string;
  note: string;
}

export const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'whatsapp-direct',
    label: 'WhatsApp Direct Checkout',
    description: 'Instant Chat & Invoicing with Dispatch Team',
    highlight: 'Recommended · Direct',
    note: 'Complete your order below and open our pre-filled WhatsApp chat (+44 7846530776) for instant invoicing and dispatch confirmation.',
  },
  {
    id: 'bank-transfer',
    label: 'Bank Transfer (Fastest)',
    description: 'Instant Verification',
    note: 'UK Faster Payments / BACS details and your order reference will be issued immediately upon submission for same-day dispatch clearance.',
  },
  {
    id: 'cryptocurrency',
    label: 'Cryptocurrency',
    description: 'BTC, ETH, USDT • Private & Secure',
    highlight: 'Private',
    note: 'We accept Bitcoin (BTC), Ethereum (ETH), and Tether (USDT). Private wallet instructions are sent with your order confirmation.',
  },
  {
    id: 'gift-card',
    label: 'Gift Card',
    description: 'Contact Follow-up',
    note: 'Submit your order and our dispatch team will follow up via email or WhatsApp (+44 7846530776) to verify gift card redemption.',
  },
];

export const DEFAULT_PAYMENT_METHOD_ID: PaymentMethodId = 'whatsapp-direct';

export function getPaymentMethodById(id: string): PaymentMethodOption | undefined {
  return PAYMENT_METHODS.find((method) => method.id === id);
}
