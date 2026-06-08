import { ENV } from '@shared/config/env';
import { ApiError, ApiResponseDto } from './types';
import { auth } from '@shared/config/firebase';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestOptions<TBody = unknown> {
  method?: HttpMethod;
  body?: TBody;
  headers?: Record<string, string>;
}

/**
 * Retrieves the current Firebase ID token, refreshing it if it's close to expiry.
 * Returns null when no user is authenticated.
 */
async function getAuthHeaders(): Promise<Record<string, string>> {
  const user = auth.currentUser;
  if (!user) return {};
  try {
    // getIdToken(true) forces a refresh when the token is expired (>1h)
    const token = await user.getIdToken(true);
    return { Authorization: `Bearer ${token}` };
  } catch {
    return {};
  }
}

/**
 * Thin HTTP client. Responsible only for making requests and returning raw DTOs.
 * No business logic here — transformation happens in entity transform layers.
 */
async function request<TResponseDto>(
  path: string,
  options: RequestOptions = {},
): Promise<TResponseDto> {
  const { method = 'GET', body, headers = {} } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), ENV.REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${ENV.API_BASE_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const json = (await response.json()) as ApiResponseDto<TResponseDto>;

    // Backend returns { status: 'error', message } even on non-2xx responses.
    // Always check status before reading data.
    if (!response.ok || json.status === 'error' || typeof json.status === 'number') {
      const message = (json as { message?: string }).message ?? 'Unexpected error';
      throw new ApiError(response.status, message);
    }

    return (json as { data: TResponseDto }).data;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof Error && err.name === 'AbortError') {
      throw new ApiError(408, 'Request timed out');
    }
    throw new ApiError(0, 'Network error');
  } finally {
    clearTimeout(timeoutId);
  }
}

export const apiClient = {
  get: <TResponseDto>(path: string, headers?: Record<string, string>) =>
    request<TResponseDto>(path, { method: 'GET', headers }),

  post: <TResponseDto, TBody = unknown>(
    path: string,
    body: TBody,
    headers?: Record<string, string>,
  ) => request<TResponseDto>(path, { method: 'POST', body, headers }),

  put: <TResponseDto, TBody = unknown>(path: string, body: TBody) =>
    request<TResponseDto>(path, { method: 'PUT', body }),

  delete: <TResponseDto>(path: string) =>
    request<TResponseDto>(path, { method: 'DELETE' }),

  // ── Authenticated variants ─────────────────────────────────────────────────
  // These automatically inject the Firebase ID token into Authorization header.

  authGet: async <TResponseDto>(path: string) => {
    const authHeaders = await getAuthHeaders();
    return request<TResponseDto>(path, { method: 'GET', headers: authHeaders });
  },

  authPost: async <TResponseDto, TBody = unknown>(path: string, body: TBody) => {
    const authHeaders = await getAuthHeaders();
    return request<TResponseDto>(path, { method: 'POST', body, headers: authHeaders });
  },

  authDelete: async <TResponseDto>(path: string) => {
    const authHeaders = await getAuthHeaders();
    return request<TResponseDto>(path, { method: 'DELETE', headers: authHeaders });
  },
};

