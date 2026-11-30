import type { Observable } from 'rxjs';

export interface PaymentInput {
  orderId: string;
}

export interface Receipt {
  id: string;
}

export type PaymentState =
  | { status: 'submitting'; orderId: string }
  | { status: 'paid'; receipt: Receipt }
  | { status: 'error'; reason: unknown };

export function createPayment(
  clicks$: Observable<PaymentInput>,
  submit: (input: PaymentInput) => Observable<Receipt>,
): Observable<PaymentState> {
  throw new Error('Задание ещё не решено');
}
