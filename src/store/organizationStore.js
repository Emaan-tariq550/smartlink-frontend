import { create } from 'zustand';
import api from '../lib/axios';

export const useOrganizationStore = create((set, get) => ({
  tags: [],
  categories: [],
  folders: [],
  isLoading: false,

  fetchAll: async () => {
    set({ isLoading: true });
    try {
      const [tagsRes, categoriesRes, foldersRes] = await Promise.all([
        api.get('/tags'),
        api.get('/categories'),
        api.get('/folders'),
      ]);
      set({
        tags: tagsRes.data.data.tags,
        categories: categoriesRes.data.data.categories,
        folders: foldersRes.data.data.folders,
      });
    } finally {
      set({ isLoading: false });
    }
  },

  createCategory: async (payload) => {
    const { data } = await api.post('/categories', payload);
    set({ categories: [...get().categories, data.data.category] });
    return data.data.category;
  },

  updateCategory: async (id, payload) => {
    const { data } = await api.patch(`/categories/${id}`, payload);
    set({ categories: get().categories.map((c) => (c._id === id ? data.data.category : c)) });
  },

  deleteCategory: async (id) => {
    await api.delete(`/categories/${id}`);
    set({ categories: get().categories.filter((c) => c._id !== id) });
  },

  createFolder: async (payload) => {
    const { data } = await api.post('/folders', payload);
    set({ folders: [...get().folders, { ...data.data.folder, linkCount: 0 }] });
    return data.data.folder;
  },

  updateFolder: async (id, payload) => {
    const { data } = await api.patch(`/folders/${id}`, payload);
    set({ folders: get().folders.map((f) => (f._id === id ? { ...data.data.folder, linkCount: f.linkCount } : f)) });
  },

  deleteFolder: async (id) => {
    await api.delete(`/folders/${id}`);
    set({ folders: get().folders.filter((f) => f._id !== id) });
  },
}));