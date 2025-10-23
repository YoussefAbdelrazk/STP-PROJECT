'use server';
import { cookies } from 'next/headers';

const COOKIE_CONFIG = {
  httpOnly: true,
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
  secure: true,
  sameSite: 'strict' as const,
};

export const getToken = async () => {
  const cookieStore = await cookies();
  return cookieStore.get('token')?.value || null;
};

export const getRefreshToken = async () => {
  const cookieStore = await cookies();
  return cookieStore.get('refreshToken')?.value || null;
};

export const setToken = async (token: string) => {
  const cookieStore = await cookies();
  cookieStore.set('token', token, COOKIE_CONFIG);
};

export const setRefreshToken = async (refreshToken: string) => {
  const cookieStore = await cookies();
  cookieStore.set('refreshToken', refreshToken, COOKIE_CONFIG);
};

export const removeToken = async () => {
  const cookieStore = await cookies();
  cookieStore.delete('token');
};

export const removeRefreshToken = async () => {
  const cookieStore = await cookies();
  cookieStore.delete('refreshToken');
};
