import { create } from 'zustand';
import api, { setAuthToken } from '../lib/axios';

export const useAuthStore = create((set, get) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isInitializing: true,
  isSubmitting: false,

  register: async ({ name, email, password }) => {
    set({ isSubmitting: true });
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      return data;
    } finally {
      set({ isSubmitting: false });
    }
  },

  login: async ({ email, password }) => {
    set({ isSubmitting: true });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      const { user, accessToken } = data.data;
      setAuthToken(accessToken);
      set({ user, accessToken, isAuthenticated: true });
      return data;
    } finally {
      set({ isSubmitting: false });
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      setAuthToken(null);
      set({ user: null, accessToken: null, isAuthenticated: false });
    }
  },

  fetchMe: async () => {
    try {
      const { data } = await api.get('/auth/me');
      set({ user: data.data.user, isAuthenticated: true });
    } catch (error) {
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ isInitializing: false });
    }
  },

  tryRestoreSession: async () => {
    try {
      const { data } = await api.post('/auth/refresh-token');
      const newAccessToken = data?.data?.accessToken;
      setAuthToken(newAccessToken);
      set({ accessToken: newAccessToken });
      await get().fetchMe();
    } catch (error) {
      set({ isInitializing: false });
    }
  },

  verifyEmail: async (token) => {
    const { data } = await api.post('/auth/verify-email', { token });
    return data;
  },

  resendVerification: async (email) => {
    const { data } = await api.post('/auth/resend-verification', { email });
    return data;
  },

  forgotPassword: async (email) => {
    const { data } = await api.post('/auth/forgot-password', { email });
    return data;
  },

  resetPassword: async ({ token, password }) => {
    const { data } = await api.post('/auth/reset-password', { token, password });
    return data;
  },
}));