import { create } from 'zustand';
import api from '../lib/axios';

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,
  isLoading: false,

  fetchNotifications: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/notifications', { params: { limit: 30 } });
      set({ notifications: data.data.notifications, unreadCount: data.data.unreadCount });
    } finally {
      set({ isLoading: false });
    }
  },

  markAsRead: async (id) => {
    await api.patch(`/notifications/${id}/read`);
    set({
      notifications: get().notifications.map((n) => (n._id === id ? { ...n, isRead: true } : n)),
      unreadCount: Math.max(get().unreadCount - 1, 0),
    });
  },

  markAllAsRead: async () => {
    await api.patch('/notifications/read-all');
    set({
      notifications: get().notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
    });
  },

  deleteNotification: async (id) => {
    const target = get().notifications.find((n) => n._id === id);
    await api.delete(`/notifications/${id}`);
    set({
      notifications: get().notifications.filter((n) => n._id !== id),
      unreadCount: target && !target.isRead ? Math.max(get().unreadCount - 1, 0) : get().unreadCount,
    });
  },
}));