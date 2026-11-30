export interface Basket {
  subtotalCents: number;
  weightGrams: number;
}

export type ShippingQuote =
  | { available: true; priceCents: number }
  | { available: false; reason: string };

export type ShippingStrategy = unknown;

export function quoteShipping(basket: Basket, strategy: ShippingStrategy): ShippingQuote {
  throw new Error('Задание ещё не решено');
}
