export interface Product {
  id: string;
  title: string;
  priceCents: number;
}

export interface CatalogResponse {
  items: Product[];
  nextCursor: string | null;
}

export function isCatalogResponse(value: unknown): boolean {
  throw new Error('Задание ещё не решено');
}
