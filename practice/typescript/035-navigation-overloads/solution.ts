export interface InternalOptions {
  replace?: boolean;
}

export interface InternalNavigation {
  kind: 'internal';
  path: string;
  replace: boolean;
}

export interface ExternalRequest {
  url: string;
  target: '_blank' | '_self';
}

export interface ExternalNavigation extends ExternalRequest {
  kind: 'external';
}

export function navigate(
  destination: string | ExternalRequest,
  options?: InternalOptions,
): InternalNavigation | ExternalNavigation {
  if (typeof destination === 'string') {
    return { kind: 'internal', path: destination, replace: options?.replace ?? false };
  }
  return { kind: 'external', url: destination.url, target: destination.target };
}
