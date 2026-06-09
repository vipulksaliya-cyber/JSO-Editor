export const security = {
  validateFileType(file: File, allowedTypes: string[]): boolean {
    return allowedTypes.some((type) => file.type === type);
  },

  validateFileSize(file: File, maxSize: number): boolean {
    return file.size <= maxSize;
  },

  sanitizeFilename(filename: string): string {
    return filename
      .replace(/[^\w\s.-]/gi, '')
      .replace(/\s+/g, '-')
      .toLowerCase()
      .slice(0, 255);
  },

  generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  },

  async validateImageStructure(file: File): Promise<boolean> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const data = event.target?.result as ArrayBuffer;
        const view = new Uint8Array(data);
        const jpeg = view[0] === 0xff && view[1] === 0xd8;
        const png = view[0] === 0x89 && view[1] === 0x50;
        const webp = view[0] === 0x52 && view[1] === 0x49;
        resolve(jpeg || png || webp);
      };
      reader.onerror = () => resolve(false);
      reader.readAsArrayBuffer(file.slice(0, 12));
    });
  },
};
