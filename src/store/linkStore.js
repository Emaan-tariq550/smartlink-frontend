import { create } from 'zustand';
import api from '../lib/axios';

export const useLinkStore = create((set, get) => ({
  links: [],
  pagination: { total: 0, page: 1, limit: 12, totalPages: 1 },
  stats: { totalLinks: 0, totalTrashed: 0, totalFavourite: 0, totalClicks: 0 },
  isLoading: false,
  isSubmitting: false,
  filters: { status: 'active', favourite: '', search: '', sort: '-createdAt', page: 1, limit: 12, tag: '', category: '', folder: '' },

  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters, page: newFilters.page || 1 } });
  },

  fetchLinks: async () => {
    set({ isLoading: true });
    try {
      const { filters } = get();
      const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== '' && v !== undefined));
      const { data } = await api.get('/links', { params });
      set({ links: data.data.links, pagination: data.data.pagination });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchStats: async () => {
    const { data } = await api.get('/links/stats/summary');
    set({ stats: data.data });
  },

  createLink: async (payload) => {
    set({ isSubmitting: true });
    try {
      const { data } = await api.post('/links', payload);
      set({ links: [data.data.link, ...get().links] });
      get().fetchStats();
      return data.data.link;
    } finally {
      set({ isSubmitting: false });
    }
  },

  updateLink: async (id, payload) => {
    set({ isSubmitting: true });
    try {
      const { data } = await api.patch(`/links/${id}`, payload);
      set({ links: get().links.map((l) => (l.id === id ? data.data.link : l)) });
      return data.data.link;
    } finally {
      set({ isSubmitting: false });
    }
  },

  moveLinkToFolder: async (id, folder) => {
    const { data } = await api.patch(`/links/${id}`, { folder });
    set({ links: get().links.map((l) => (l.id === id ? data.data.link : l)) });
  },

  softDeleteLink: async (id) => {
    await api.delete(`/links/${id}`);
    set({ links: get().links.filter((l) => l.id !== id) });
    get().fetchStats();
  },

  restoreLink: async (id) => {
    const { data } = await api.patch(`/links/${id}/restore`);
    set({ links: get().links.filter((l) => l.id !== id) });
    get().fetchStats();
    return data.data.link;
  },

  permanentDeleteLink: async (id) => {
    await api.delete(`/links/${id}/permanent`);
    set({ links: get().links.filter((l) => l.id !== id) });
    get().fetchStats();
  },

  toggleFavourite: async (id) => {
    const { data } = await api.patch(`/links/${id}/favourite`);
    set({ links: get().links.map((l) => (l.id === id ? data.data.link : l)) });
    get().fetchStats();
  },

  generateQR: async (id, color) => {
    const { data } = await api.post(`/bulk/links/${id}/qr`, { color });
    set({ links: get().links.map((l) => (l.id === id ? { ...l, qrCodeDataUrl: data.data.qrCodeDataUrl, qrColor: color } : l)) });
    return data.data.qrCodeDataUrl;
  },

  bulkCreate: async (urls) => {
    const { data } = await api.post('/bulk/urls', { urls });
    get().fetchStats();
    return data.data;
  },

  importCsv: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/bulk/csv-import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    get().fetchStats();
    return data.data;
  },

  exportCsv: async () => {
    const response = await api.get('/bulk/csv-export', { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'smartlink-links-export.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
  },

  downloadLinkReport: async (id, shortCode) => {
    const response = await api.get(`/reports/links/${id}/pdf`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `report-${shortCode}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },

  downloadSummaryReport: async () => {
    const response = await api.get('/reports/summary/pdf', { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'smartlink-summary-report.pdf');
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
}));