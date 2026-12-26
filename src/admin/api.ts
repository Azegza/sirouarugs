import type { Article, Enquiry, Rug, Settings } from '../types';

export interface AdminData {
  rugs: Rug[];
  articles: Article[];
  enquiries: Enquiry[];
  settings: Settings;
  whatsappClicks: number;
  emailReady: boolean;
}

export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

export async function api<T = unknown>(method: string, path: string, body?: unknown): Promise<T> {
  const file = body instanceof Blob;
  const response = await fetch(`/api/admin${path}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': file ? body.type || 'image/jpeg' : 'application/json' },
    body: body === undefined ? undefined : file ? body : JSON.stringify(body),
  }).catch(() => {
    throw new ApiError('No connection to the site. Your changes are not saved.', 0);
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(result.error ?? 'Something went wrong.', response.status);
  return result as T;
}
