'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/store/appStore';
import { Type, RotateCcw, Check } from 'lucide-react';
import { WatermarkSettings } from '@/types';
import toast from 'react-hot-toast';

export const WatermarkEditor: React.FC = () => {
  const { setWatermarkSettings } = useAppStore();
  const [text, setText] = useState('© JSO Editor');
  const [fontSize, setFontSize] = useState(48);
  const [opacity, setOpacity] = useState(0.5);
  const [color, setColor] = useState('#D4A574');
  const [position, setPosition] = useState('bottom-right');

  const handleSave = () => {
    const settings: WatermarkSettings = {
      id: Date.now().toString(),
      type: 'text',
      text: {
        content: text,
        font: 'Inter',
        fontSize,
        color,
        opacity: opacity * 100,
      },
      position,
      margins: { top: 20, right: 20, bottom: 20, left: 20 },
    };

    setWatermarkSettings(settings);
    toast.success('Watermark preset saved');
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h3 className="text-lg font-semibold text-accent mb-4 flex items-center gap-2">
        <Type className="h-5 w-5 text-primary" />
        Text Watermark
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-accent mb-2">Watermark Text</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-3 py-2 border border-beige-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter watermark text"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-accent mb-2">
              Font Size: {fontSize}px
            </label>
            <input
              type="range"
              min="12"
              max="120"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-accent mb-2">
              Opacity: {Math.round(opacity * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-accent mb-2">Color</label>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full h-10 rounded-lg cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-accent mb-2">Position</label>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="w-full px-3 py-2 border border-beige-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="top-left">Top Left</option>
              <option value="top-center">Top Center</option>
              <option value="top-right">Top Right</option>
              <option value="middle-center">Center</option>
              <option value="bottom-left">Bottom Left</option>
              <option value="bottom-center">Bottom Center</option>
              <option value="bottom-right">Bottom Right</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              setText('© JSO Editor');
              setFontSize(48);
              setOpacity(0.5);
              setColor('#D4A574');
              setPosition('bottom-right');
            }}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-200 text-accent rounded-lg hover:bg-gray-300 transition"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition"
          >
            <Check className="h-4 w-4" />
            Save Preset
          </button>
        </div>
      </div>
    </div>
  );
};

export default WatermarkEditor;
