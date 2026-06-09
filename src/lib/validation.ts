import { FILE_CONSTRAINTS } from '@/constants';

export const validation = {
  validateImageFile(file: File): { valid: boolean; error?: string } {
    if (file.size > FILE_CONSTRAINTS.MAX_FILE_SIZE) {
      return { valid: false, error: 'File size exceeds 100MB limit' };
    }

    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !FILE_CONSTRAINTS.ALLOWED_FORMATS.includes(ext)) {
      return { valid: false, error: 'Invalid file format' };
    }

    return { valid: true };
  },

  validateWatermarkText(text: string): { valid: boolean; error?: string } {
    if (!text || text.trim().length === 0) {
      return { valid: false, error: 'Text cannot be empty' };
    }
    if (text.length > 500) {
      return { valid: false, error: 'Text too long' };
    }
    return { valid: true };
  },
};
