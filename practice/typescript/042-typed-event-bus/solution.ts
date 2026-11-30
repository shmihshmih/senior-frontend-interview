export interface CatalogEvents {
  selected: { id: string };
  cleared: undefined;
}

export function createEventBus<Events extends object>(): unknown {
  throw new Error('Задание ещё не решено');
}
