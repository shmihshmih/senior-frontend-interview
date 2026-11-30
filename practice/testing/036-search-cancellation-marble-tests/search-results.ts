import { Observable, catchError, map, of, switchMap } from 'rxjs';

export type SearchResult =
  | { kind: 'found'; term: string; matches: readonly string[] }
  | { kind: 'failed'; term: string; reason: unknown };

export function searchResults(
  submissions$: Observable<string>,
  lookup: (term: string) => Observable<readonly string[]>,
): Observable<SearchResult> {
  return submissions$.pipe(
    switchMap(term => lookup(term).pipe(
      map((matches): SearchResult => ({ kind: 'found', term, matches })),
      catchError((reason: unknown) => of<SearchResult>({ kind: 'failed', term, reason })),
    )),
  );
}
