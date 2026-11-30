import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

export interface Order {
  id: string;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class AccountApi {
  signedIn = false;

  readOrder(id: string): Observable<Order> {
    return id === 'order-1'
      ? of({ id, title: 'Заказ 1' })
      : throwError(() => new Error('Заказ не найден'));
  }
}
