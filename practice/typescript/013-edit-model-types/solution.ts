export const product = {
  id: 'p-1',
  createdAt: '2026-11-29',
  title: 'Чайник',
  priceCents: 199_900,
  available: true,
  description: null as string | null,
};

export type Product = typeof product;
export type ProductForm = unknown;
export type ProductPatch = unknown;
