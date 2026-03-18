/**
 * Envelope returned by the backend on success.
 * { "status": "success", "data": { ... } }
 */
export interface ApiSuccessResponseDto<T> {
  status: 'success';
  data: T;
}

/**
 * Envelope returned by the backend on error.
 * { "status": "error" | number, "message": "...", "error"?: "..." }
 */
export interface ApiErrorResponseDto {
  status: 'error' | number;
  message: string;
  error?: string;
}

/** Union of both envelopes — used internally by the client. */
export type ApiResponseDto<T> = ApiSuccessResponseDto<T> | ApiErrorResponseDto;

/**
 * Generic HTTP error used throughout the app.
 * statusCode matches the HTTP status (429, 502, 500, etc.).
 */
export class ApiError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
