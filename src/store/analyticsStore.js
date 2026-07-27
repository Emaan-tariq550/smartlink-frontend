import { create } from 'zustand';
import api from '../lib/axios';

const emptyAnalytics = {
  totals: { totalClicks: 0, uniqueVisitors: 0, returningVisitors: 0, newVisitors: 0 },
  timeline: [],
  browserBreakdown: [],
  deviceBreakdown: [],
  osBreakdown: [],
  countryBreakdown: [],
  referrerBreakdown: [],
  heatmap: [],
  recentActivity: [],
  topLinks: [],
};

export const useAnalyticsStore = create((set, get) => ({
  overview: emptyAnalytics,
  linkAnalytics: {},
  isLoadingOverview: false,
  isLoadingLink: false,
  rangeDays: 30,

  setRangeDays: (days) => set({ rangeDays: days }),

  fetchOverview: async () => {
    set({ isLoadingOverview: true });
    try {
      const { data } = await api.get('/analytics/overview', { params: { days: get().rangeDays } });
      set({ overview: data.data });
    } finally {
      set({ isLoadingOverview: false });
    }
  },

  fetchLinkAnalytics: async (linkId) => {
    set({ isLoadingLink: true });
    try {
      const { data } = await api.get(`/analytics/links/${linkId}`, { params: { days: get().rangeDays } });
      set({ linkAnalytics: { ...get().linkAnalytics, [linkId]: data.data } });
      return data.data;
    } finally {
      set({ isLoadingLink: false });
    }
  },
}));