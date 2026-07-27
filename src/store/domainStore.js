import { create } from 'zustand';
import api from '../lib/axios';

export const useDomainStore = create((set, get) => ({
  domains: [],
  isLoading: false,
  isSubmitting: false,

  fetchDomains: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/domains');
      set({ domains: data.data.domains });
    } finally {
      set({ isLoading: false });
    }
  },

  addDomain: async (hostname) => {
    set({ isSubmitting: true });
    try {
      const { data } = await api.post('/domains', { hostname });
      set({ domains: [data.data.domain, ...get().domains] });
      return data.data;
    } finally {
      set({ isSubmitting: false });
    }
  },

  verifyDomain: async (id) => {
    const { data } = await api.patch(`/domains/${id}/verify`);
    set({ domains: get().domains.map((d) => (d._id === id ? data.data.domain : d)) });
  },

  deleteDomain: async (id) => {
    await api.delete(`/domains/${id}`);
    set({ domains: get().domains.filter((d) => d._id !== id) });
  },
}));