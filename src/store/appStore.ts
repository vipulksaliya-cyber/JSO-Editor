import { create } from 'zustand';
import { UploadedImage, WatermarkSettings, AdminSettings } from '@/types';
import { storage } from '@/lib/storage';
import { STORAGE_KEYS } from '@/constants';

interface AppStore {
  images: UploadedImage[];
  addImages: (images: UploadedImage[]) => void;
  removeImage: (id: string) => void;
  clearImages: () => void;
  updateImage: (id: string, updates: Partial<UploadedImage>) => void;
  watermarkSettings: WatermarkSettings | null;
  setWatermarkSettings: (settings: WatermarkSettings) => void;
  adminSettings: AdminSettings | null;
  setAdminSettings: (settings: AdminSettings) => void;
  loadAdminSettings: () => void;
  currentEditingImageId: string | null;
  setCurrentEditingImageId: (id: string | null) => void;
  isProcessing: boolean;
  setIsProcessing: (processing: boolean) => void;
}

export const useAppStore = create<AppStore>((set, get) => ({
  images: [],
  addImages: (images) => set((state) => ({ images: [...state.images, ...images] })),
  removeImage: (id) => set((state) => ({ images: state.images.filter((img) => img.id !== id) })),
  clearImages: () => set({ images: [] }),
  updateImage: (id, updates) =>
    set((state) => ({
      images: state.images.map((img) => (img.id === id ? { ...img, ...updates } : img)),
    })),
  watermarkSettings: null,
  setWatermarkSettings: (settings) => {
    storage.setItem(STORAGE_KEYS.WATERMARK_PRESET, settings);
    set({ watermarkSettings: settings });
  },
  adminSettings: null,
  setAdminSettings: (settings) => {
    storage.setItem(STORAGE_KEYS.ADMIN_SETTINGS, settings);
    set({ adminSettings: settings });
  },
  loadAdminSettings: () => {
    const settings = storage.getItem<AdminSettings>(STORAGE_KEYS.ADMIN_SETTINGS);
    if (settings) set({ adminSettings: settings });
  },
  currentEditingImageId: null,
  setCurrentEditingImageId: (id) => set({ currentEditingImageId: id }),
  isProcessing: false,
  setIsProcessing: (processing) => set({ isProcessing: processing }),
}));
