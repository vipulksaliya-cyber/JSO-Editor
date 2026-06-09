'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useAppStore } from '@/store/appStore';
import { RotateCcw, Download } from 'lucide-react';
import { imageProcessing } from '@/lib/imageProcessing';
import toast from 'react-hot-toast';

export const MagicEraser: React.FC = () => {
  const { images, currentEditingImageId, updateImage } = useAppStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(30);

  const currentImage = images.find((img) => img.id === currentEditingImageId);

  useEffect(() => {
    if (!currentImage || !canvasRef.current) return;

    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.drawImage(img, 0, 0);
    };
    img.src = currentImage.preview;
  }, [currentImage]);

  if (!currentImage) {
    return <div className="text-center py-8 text-gray-500">Select an image to edit</div>;
  }

  const handleMouseDown = () => setIsDrawing(true);
  const handleMouseUp = () => setIsDrawing(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(x - brushSize / 2, y - brushSize / 2, brushSize, brushSize);
  };

  const handleReset = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const img = new Image();
    img.onload = () => {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
      }
    };
    img.src = currentImage.preview;
  };

  const handleSave = async () => {
    if (!canvasRef.current) return;

    try {
      const blob = await imageProcessing.canvasToBlob(canvasRef.current, 'image/png');
      const url = URL.createObjectURL(blob);

      updateImage(currentImage.id, {
        processedImage: url,
        processed: true,
      });

      toast.success('Image edited successfully');
    } catch (error) {
      toast.error('Failed to save image');
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl p-4 shadow">
        <h3 className="text-lg font-semibold text-accent mb-4">✨ Magic Eraser - Draw to Remove</h3>

        <div className="mb-4">
          <label className="block text-sm font-medium text-accent mb-2">Brush Size: {brushSize}px</label>
          <input
            type="range"
            min="5"
            max="100"
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseUp}
          className="w-full border-2 border-beige-200 rounded-lg cursor-crosshair bg-white"
          style={{ maxHeight: '400px' }}
        />

        <div className="flex gap-2 mt-4">
          <button
            onClick={handleReset}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-200 text-accent rounded-lg hover:bg-gray-300 transition"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition"
          >
            <Download className="h-4 w-4" />
            Apply Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default MagicEraser;
