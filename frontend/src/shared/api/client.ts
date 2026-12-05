import axios, { type AxiosError } from 'axios';
import createAuthRefresh from 'axios-auth-refresh';
import type { AxiosAuthRefreshRequestConfig } from 'axios-auth-refresh';
import { useAuthStore } from '@/shared/auth/auth.store';
import { queryClient } from '@/shared/lib/query-client';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

createAuthRefresh(
  api,
  async (failedRequest: AxiosError) => {
    try {
      const { data } = await api.post<{ accessToken: string }>(
        '/auth/refresh',
        undefined,
        { skipAuthRefresh: true } as AxiosAuthRefreshRequestConfig,
      );

      useAuthStore.getState().setAccessToken(data.accessToken);

      if (failedRequest.response) {
        failedRequest.response.config.headers.Authorization = `Bearer ${data.accessToken}`;
      }
    } catch (refreshError) {
      useAuthStore.getState().logout();
      queryClient.clear();
      throw refreshError;
    }
  },
  {
    deduplicateRefresh: true,
    maxRetries: 3,
    shouldRefresh: (error) => {
      const url = error.config?.url ?? '';
      return error.response?.status === 401 && !url.includes('/auth/');
    },
  },
);
