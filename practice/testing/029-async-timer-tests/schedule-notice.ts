export type Notice =
  | { status: 'ready'; text: string }
  | { status: 'error'; reason: unknown };

export function scheduleNotice(
  delayMs: number,
  load: () => Promise<string>,
  publish: (notice: Notice) => void,
): () => void {
  let cancelled = false;
  const timer = setTimeout(() => {
    void load().then(
      text => { if (!cancelled) publish({ status: 'ready', text }); },
      reason => { if (!cancelled) publish({ status: 'error', reason }); },
    );
  }, delayMs);
  return () => {
    cancelled = true;
    clearTimeout(timer);
  };
}
