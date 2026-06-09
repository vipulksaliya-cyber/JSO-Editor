export interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  name: string;
  type: string;
  size: number;
  dimensions: { width: number; height: number };
  createdAt: Date;
  processed: boolean;
  processedImage?: string;
  error?: string;
}

export interface WatermarkSettings {
  id: string;
  type: 'logo' | 'text' | 'combined';
  text?: {
    content: string;
    font: string;
    fontSize: number;
    color: string;
    opacity: number;
  };
  position: string;
  margins: { top: number; right: number; bottom: number; left: number };
}

export interface AdminSettings {
  autoApplyWatermark: boolean;
  watermarkPreset: WatermarkSettings | null;
  batchSize: number;
  enableMagicEraser: boolean;
  jpegQuality: number;
}
