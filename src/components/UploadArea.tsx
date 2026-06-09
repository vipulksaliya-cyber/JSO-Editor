'use client';

import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Cloud, Plus } from 'lucide-react';
import { security } from '@/lib/security';
import { validation } from '@/lib/validation';
import { useAppStore } from '@/store/appStore';
import toast from 'react-hot-toast';

export const UploadArea: React.FC = () => {
  const { addImages } = useAppStore();

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const validImages: any[] = [];

      for (const file of acceptedFiles) {
        const validationResult = validation.validateImageFile(file);
        if (!validationResult.valid) {
          toast.error(`${file.name}: ${validationResult.error}`);
          continue;
        }

        const isValidStructure = await security.validateImageStructure(file);
        if (!isValidStructure) {
          toast.error(`${file.name}: Invalid image file`);
          continue;
        }

        const preview = URL.createObjectURL(file);
        const img = new Image();

        img.onload = () => {
          validImages.push({
            id: security.generateId(),
            file,
            preview,
            name: security.sanitizeFilename(file.name),
            type: file.type,
            size: file.size,
            dimensions: { width: img.width, height: img.height },
            createdAt: new Date(),
            processed: false,
          });

          if (validImages.length === acceptedFiles.length) {
            addImages(validImages);
            toast.success(`${validImages.length} images uploaded`);
          }
        };

        img.src = preview;
      }
    },
    [addImages]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition ${
        isDragActive
          ? 'border-primary bg-primary/5'
          : 'border-beige-300 hover:border-primary hover:bg-beige-50'
      }`}
    >
      <input {...getInputProps()} />
      <Cloud className="mx-auto h-12 w-12 text-primary mb-3" />
      <h3 className="text-lg font-semibold text-accent mb-1">
        {isDragActive ? 'Drop images here' : 'Upload Images'}
      </h3>
      <p className="text-sm text-gray-500 mb-3">Drag & drop or click to select (JPG, PNG, WEBP)</p>
      <button className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition">
        <Plus className="h-4 w-4" />
        Select Files
      </button>
    </div>
  );
};

export default UploadArea;
