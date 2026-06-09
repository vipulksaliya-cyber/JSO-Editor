'use client';

import React, { useState } from 'react';
import { Settings, Save, RefreshCw, Toggle2 } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { AdminSettings } from '@/types';
import toast from 'react-hot-toast';

export const AdminPanel: React.FC = () => {
  const { adminSettings, setAdminSettings } = useAppStore();
  const [localSettings, setLocalSettings] = useState<AdminSettings>(
    adminSettings || {
      autoApplyWatermark: true,
      watermarkPreset: null,
      batchSize: 10,
      enableMagicEraser: true,
      jpegQuality: 100,
    }
  );
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      setAdminSettings(localSettings);
      toast.success('Settings saved! App will reload...');
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-primary to-primary/80 text-white p-6 flex items-center gap-3">
          <Settings className="h-6 w-6" />
          <h2 className="text-2xl font-bold">Admin Settings</h2>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-accent flex items-center gap-2">
              <Toggle2 className="h-5 w-5 text-primary" />
              Feature Toggles
            </h3>

            {[
              { key: 'enableMagicEraser', label: '✨ Magic Eraser Tool' },
              { key: 'autoApplyWatermark', label: '🔖 Auto-Apply Watermark' },
            ].map((feature) => (
              <label
                key={feature.key}
                className="flex items-center gap-3 p-3 border border-beige-200 rounded-lg hover:bg-beige-50 cursor-pointer transition"
              >
                <input
                  type="checkbox"
                  checked={localSettings[feature.key as keyof AdminSettings] as boolean}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      [feature.key]: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-primary"
                />
                <span className="font-medium text-accent">{feature.label}</span>
              </label>
            ))}
          </div>

          <div className="border-t border-beige-200 pt-6 space-y-4">
            <h3 className="text-lg font-semibold text-accent">Quality Settings</h3>

            <div>
              <label className="block text-sm font-medium text-accent mb-2">
                Batch Size: {localSettings.batchSize}
              </label>
              <input
                type="range"
                min="1"
                max="50"
                value={localSettings.batchSize}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, batchSize: Number(e.target.value) })
                }
                className="w-full"
              />
              <p className="text-xs text-gray-500 mt-1">Number of images to process simultaneously</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-accent mb-2">
                JPEG Quality: {localSettings.jpegQuality}%
              </label>
              <input
                type="range"
                min="50"
                max="100"
                value={localSettings.jpegQuality}
                onChange={(e) =>
                  setLocalSettings({ ...localSettings, jpegQuality: Number(e.target.value) })
                }
                className="w-full"
              />
            </div>
          </div>

          <div className="border-t border-beige-200 pt-6 flex gap-3">
            <button
              onClick={() => window.location.reload()}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-200 text-accent rounded-lg hover:bg-gray-300 transition font-medium"
            >
              <RefreshCw className="h-5 w-5" />
              Cancel
            </button>
            <button
              onClick={handleSaveChanges}
              disabled={isSaving}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition font-medium disabled:opacity-50"
            >
              <Save className="h-5 w-5" />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
