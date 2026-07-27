import { create } from 'zustand';
import api from '../lib/axios';

export const useApiKeyStore = create((set, get) => ({
  apiKeys: [],
  isLoading: false,
  isSubmitting: false,

  fetchApiKeys: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/api-keys');
      set({ apiKeys: data.data.apiKeys });
    } finally {
      set({ isLoading: false });
    }
  },

  createApiKey: async (name) => {
    set({ isSubmitting: true });
    try {
      const { data } = await api.post('/api-keys', { name });
      set({ apiKeys: [{ ...data.data.apiKey, isActive: true }, ...get().apiKeys] });
      return data.data.rawKey;
    } finally {
      set({ isSubmitting: false });
    }
  },

  revokeApiKey: async (id) => {
    await api.patch(`/api-keys/${id}/revoke`);
    set({ apiKeys: get().apiKeys.map((k) => (k._id === id ? { ...k, isActive: false } : k)) });
  },

  deleteApiKey: async (id) => {
    await api.delete(`/api-keys/${id}`);
    set({ apiKeys: get().apiKeys.filter((k) => k._id !== id) });
  },
}));