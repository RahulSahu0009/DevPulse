export interface ApiSuccess<T> { // create a generic interface for successful API responses
  data: T;
  meta?: unknown;
}

export interface ApiErrorBody { // create a generic interface for API error responses
    code: string;
    message: string;
    details?: unknown;
}