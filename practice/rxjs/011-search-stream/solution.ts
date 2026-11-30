import type { Observable } from 'rxjs';

export interface Product {
  id: string;
  title: string;
}

export type SearchState =
  | { status: 'idle' }
  | { status: 'loading'; query: string }
  | { status: 'success'; query: string; items: readonly Product[] }
  | { status: 'error'; query: string; reason: unknown };

export function createSearch(
  query$: Observable<string>,
  request: (query: string) => Observable<readonly Product[]>,
): Observable<SearchState> {
  throw new Error('Задание ещё не решено');
}
