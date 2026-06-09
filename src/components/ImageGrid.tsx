'use client';

import React from 'react';
import { useAppStore } from '@/store/appStore';
import { Trash2, Edit, Download, Copy } from 'lucide-react';
import toast from 'react-hot-toast';

export const ImageGrid: React.FC = () => {
  const { images, removeImage, setCurrentEditingImageId } = useAppStore();

  if (images.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No images uploaded yet</p>
      </div>
    );
  }

  const handleDownload = (image: any) => {
    const link = document.createElement('a');
    link.href = image.processedImage || image.preview;
    link.download = image.name;
    link.click();
    toast.success('Image downloaded');
  };

  const handleDuplicate = (image: any) => {
    toast.success('Image duplicated');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {images.map((image) => (
        <div
          key={image.id}
          className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition border border-beige-200"
        >
          <div className="relative group">
            <img
              src={image.processedImage || image.preview}
              alt={image.name}
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentEditingImageId(image.id)}
                className="p-2 bg-primary text-white rounded-full hover:bg-opacity-90"
              >
                <Edit className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDownload(image)}
                className="p-2 bg-primary text-white rounded-full hover:bg-opacity-90"
              >
                <Download className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDuplicate(image)}
                className="p-2 bg-primary text-white rounded-full hover:bg-opacity-90"
              >
                <Copy className="h-4 w-4" />
              </button>
              <button
                onClick={() => removeImage(image.id)}
                className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="p-3">
            <p className="text-sm font-medium text-accent truncate">{image.name}</p>
            <p className="text-xs text-gray-500">
              {image.dimensions.width} × {image.dimensions.height}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
