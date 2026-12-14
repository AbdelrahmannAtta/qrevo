import { env } from '@/config/env';

export class ServiceRequestError extends Error {
  code: string;
  status: number;

  constructor(message: string, code = 'SERVICE_ERROR', status = 500) {
    super(message);
    this.name = 'ServiceRequestError';
    this.code = code;
    this.status = status;
  }
}

export async function mockDelay(ms = 240): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  if (!env.apiBaseUrl) {
    throw new ServiceRequestError(
      'Backend API URL is not configured.',
      'NO_BACKEND_URL',
      503
    );
  }

  const url = `${env.apiBaseUrl.replace(/\/$/, '')}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });

  if (res.status === 401) {
    throw new ServiceRequestError('Unauthorized session', 'UNAUTHORIZED', 401);
  }

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new ServiceRequestError(
      text || `Request failed with status ${res.status}`,
      'HTTP_ERROR',
      res.status
    );
  }

  return (await res.json()) as T;
}
