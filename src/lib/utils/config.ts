import { handleError } from '@/lib/utils/error-handler';
import axios, { AxiosRequestConfig, Method } from 'axios';
import { getToken } from './cookies';

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  errors: Record<string, string | string[]>;
}

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL!;
// base API for JSON requests
export const baseAPI = async () => {
  const token = await getToken();
  return axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
};
// base API for form data requests
export const baseAPIForm = async () => {
  const token = await getToken();
  return axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Content-Type': 'multipart/form-data',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
};

// call API
export async function callAPI<T>(
  method: Method,
  url: string,
  data?: unknown,
  config?: AxiosRequestConfig,
  isForm: boolean = false,
): Promise<ApiResponse<T>> {
  try {
    const api = isForm ? await baseAPIForm() : await baseAPI();

    const response = await api.request<ApiResponse<T>>({
      method,
      url,
      data,
      ...config,
    });

    return {
      success: response?.data?.success ?? true,
      data: response?.data?.data,
      message: response?.data?.message || 'ok',
      errors: response?.data?.errors || {},
    };
  } catch (error) {
    console.error(`API error [${method.toUpperCase()} ${url}]`, error);
    return handleError(error) as ApiResponse<T>;
  }
}
