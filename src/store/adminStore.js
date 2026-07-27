import { create } from 'zustand';
import api from '../lib/axios';

export const useAdminStore = create((set, get) => ({
  stats: null,
  users: [],
  usersPagination: { total: 0, page: 1, totalPages: 1 },
  links: [],
  linksPagination: { total: 0, page: 1, totalPages: 1 },
  flaggedLinks: [],
  isLoading: false,

  fetchStats: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/admin/stats');
      set({ stats: data.data });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchUsers: async (params = {}) => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/admin/users', { params });
      set({ users: data.data.users, usersPagination: data.data.pagination });
    } finally {
      set({ isLoading: false });
    }
  },

  banUser: async (id, reason) => {
    const { data } = await api.patch(`/admin/users/${id}/ban`, { reason });
    set({ users: get().users.map((u) => (u.id === id ? data.data.user : u)) });
  },

  unbanUser: async (id) => {
    const { data } = await api.patch(`/admin/users/${id}/unban`);
    set({ users: get().users.map((u) => (u.id === id ? data.data.user : u)) });
  },

  deleteUser: async (id) => {
    await api.delete(`/admin/users/${id}`);
    set({ users: get().users.filter((u) => u.id !== id) });
  },

  fetchLinks: async (params = {}) => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/admin/links', { params });
      set({ links: data.data.links, linksPagination: data.data.pagination });
    } finally {
      set({ isLoading: false });
    }
  },

  disableLink: async (id) => {
    const { data } = await api.patch(`/admin/links/${id}/disable`);
    set({ links: get().links.map((l) => (l.id === id ? { ...data.data.link, ownerInfo: l.ownerInfo } : l)) });
  },

  enableLink: async (id) => {
    const { data } = await api.patch(`/admin/links/${id}/enable`);
    set({ links: get().links.map((l) => (l.id === id ? { ...data.data.link, ownerInfo: l.ownerInfo } : l)) });
  },

  adminDeleteLink: async (id) => {
    await api.delete(`/admin/links/${id}`);
    set({ links: get().links.filter((l) => l.id !== id) });
  },

  fetchFlaggedLinks: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/admin/spam');
      set({ flaggedLinks: data.data.links });
    } finally {
      set({ isLoading: false });
    }
  },

  rescanLink: async (id) => {
    const { data } = await api.post(`/admin/links/${id}/scan`);
    set({ flaggedLinks: get().flaggedLinks.filter((l) => l.id !== id || data.data.scanResult.isSpam) });
    return data.data.scanResult;
  },
}));