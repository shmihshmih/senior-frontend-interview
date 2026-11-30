import type { Observable } from 'rxjs';

export function createSharedData<T>(load: () => Observable<T>): Observable<T> {
  throw new Error('Задание ещё не решено');
}
