export type DeliveryOptionId = 'regular' | 'fast' | 'ultra' | 'international';

export interface DeliveryOption {
  id: DeliveryOptionId;
  label: string;
  timeframe: string;
  feeGbp: number;
  feeFormatted: string;
}

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'regular',
    label: 'Regular Delivery (3-5 days)',
    timeframe: '3-5 business days',
    feeGbp: 20,
    feeFormatted: '£20.00',
  },
  {
    id: 'fast',
    label: 'Fast Delivery (2 days)',
    timeframe: '2 business days',
    feeGbp: 40,
    feeFormatted: '£40.00',
  },
  {
    id: 'ultra',
    label: 'Super Fast Ultra Same Day',
    timeframe: 'Same-day courier',
    feeGbp: 80,
    feeFormatted: '£80.00',
  },
  {
    id: 'international',
    label: 'International Shipping',
    timeframe: 'Tracked worldwide express',
    feeGbp: 25,
    feeFormatted: '£25.00',
  },
];

export const DEFAULT_DELIVERY_ID: DeliveryOptionId = 'regular';

export function getDeliveryOptionById(id: string): DeliveryOption | undefined {
  return DELIVERY_OPTIONS.find((opt) => opt.id === id);
}
