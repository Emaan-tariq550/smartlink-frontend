import { create } from 'zustand';
import api from '../lib/axios';
import { useAuthStore } from './authStore';

export const useProfileStore = create((set, get) => ({
  isSubmitting: false,
  isUploadingAvatar: false,

  updateProfile: async (payload) => {
    set({ isSubmitting: true });
    try {
      const { data } = await api.patch('/profile', payload);
      useAuthStore.setState({ user: data.data.user });
      return data.data.user;
    } finally {
      set({ isSubmitting: false });
    }
  },

  uploadAvatar: async (file) => {
    set({ isUploadingAvatar: true });
    try {
      const formData = new FormData();
      formData.append('avatar', file);
      const { data } = await api.post('/profile/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      useAuthStore.setState({ user: { ...useAuthStore.getState().user, avatar: data.data.avatar } });
      return data.data.avatar;
    } finally {
      set({ isUploadingAvatar: false });
    }
  },

  removeAvatar: async () => {
    await api.delete('/profile/avatar');
    useAuthStore.setState({ user: { ...useAuthStore.getState().user, avatar: '' } });
  },

  changePassword: async (payload) => {
    set({ isSubmitting: true });
    try {
      await api.post('/profile/change-password', payload);
    } finally {
      set({ isSubmitting: false });
    }
  },

  updateNotificationSettings: async (payload) => {
    const { data } = await api.patch('/profile/notification-settings', payload);
    useAuthStore.setState({
      user: { ...useAuthStore.getState().user, notificationSettings: data.data.notificationSettings },
    });
    return data.data.notificationSettings;
  },

  setup2FA: async () => {
    const { data } = await api.post('/profile/2fa/setup');
    return data.data;
  },

  verify2FA: async (token) => {
    const { data } = await api.post('/profile/2fa/verify', { token });
    useAuthStore.setState({ user: { ...useAuthStore.getState().user, twoFactorEnabled: true } });
    return data.data.backupCodes;
  },

  disable2FA: async (password) => {
    await api.post('/profile/2fa/disable', { password });
    useAuthStore.setState({ user: { ...useAuthStore.getState().user, twoFactorEnabled: false } });
  },
}));