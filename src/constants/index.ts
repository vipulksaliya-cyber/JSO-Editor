export const APP_NAME = 'JSO Editor';
export const APP_VERSION = '1.0.0';

export const COLORS = {
  primary: '#D4A574',
  secondary: '#F5F1ED',
  accent: '#2D2D2D',
  white: '#FFFFFF',
} as const;

export const FILE_CONSTRAINTS = {
  MAX_FILE_SIZE: 100 * 1024 * 1024,
  MAX_BATCH_SIZE: 50,
  ALLOWED_FORMATS: ['jpg', 'jpeg', 'png', 'webp'],
} as const;

export const STORAGE_KEYS = {
  LOGO: 'jso_logo',
  WATERMARK_PRESET: 'jso_watermark_preset',
  ADMIN_SETTINGS: 'jso_admin_settings',
} as const;
