import type { Observable } from 'rxjs';

export interface CartLine {
  id: string;
  title: string;
  unitPriceCents: number;
  quantity: number;
}

export abstract class CartApi {
  abstract read(): Observable<readonly CartLine[]>;
  abstract updateQuantity(id: string, quantity: number): Observable<readonly CartLine[]>;
}
