import type { Observable } from 'rxjs';

export type OrderStatus = 'pending' | 'paid' | 'cancelled';

export interface PollOptions {
  intervalMs: number;
  retryDelayMs: number;
  maxRetries: number;
}

export function pollOrder(
  readStatus: () => Observable<OrderStatus>,
  stop$: Observable<unknown>,
  options: PollOptions,
): Observable<OrderStatus> {
  throw new Error('Задание ещё не решено');
}
