export type RequestState<T> = unknown;

export function describeState<T>(state: RequestState<T>, format: (data: T) => string): string {
  throw new Error('Задание ещё не решено');
}
