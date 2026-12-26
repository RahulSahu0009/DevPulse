import axios from 'axios';
import { ApiError } from './ApiError';
import type { ApiErrorBody } from '@/types/api';

const client = axios.create({
  baseURL: '/api',
  withCredentials: true, 
  headers: {
    'Content-Type': 'application/json',
  },
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response) {
      const data = error.response.data as { error?: ApiErrorBody };
      if (data?.error) {
        throw new ApiError(
          error.response.status,
          data.error.code,
          data.error.message,
          data.error.details
        );
      }
    }

    throw new ApiError(
      error.response?.status || 500,
      'NETWORK_ERROR',
      error.message || 'An unexpected error occurred'
    );
  }
);

export default client;