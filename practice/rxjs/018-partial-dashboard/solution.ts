import type { Observable } from 'rxjs';

export interface Profile {
  name: string;
}

export interface Order {
  id: string;
}

export type WidgetResult<T> =
  | { status: 'success'; data: T }
  | { status: 'error'; reason: unknown };

export interface DashboardRequests {
  profile: Observable<Profile>;
  orders: Observable<readonly Order[]>;
}

export interface DashboardState {
  profile: WidgetResult<Profile>;
  orders: WidgetResult<readonly Order[]>;
}

export function loadDashboard(requests: DashboardRequests): Observable<DashboardState> {
  throw new Error('Задание ещё не решено');
}
