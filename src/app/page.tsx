'use client';

import React, { useEffect, useState } from 'react';
import { useAppStore } from '@/store/appStore';
import Header from '@/components/Header';
import UploadArea from '@/components/UploadArea';
import ImageGrid from '@/components/ImageGrid';
import MagicEraser from '@/components/MagicEraser';
import WatermarkEditor from '@/components/WatermarkEditor';
import AdminPanel from '@/components/AdminPanel';
import JSZip from 'jszip';
import toast from 'react-hot-toast';

export default function Home() {
  const { images, watermarkSettings, setWatermarkSettings, loadAdminSettings } = useAppStore();
  const [activeTab, setActiveTab] = useState<'upload' | 'edit' | 'watermark' | 'download'>('upload');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [logoUrl, setLogoUrl] = useState('');

  useEffect(() => {
    loadAdminSettings();
    const stored = localStorage.getItem('jso_logo');
    if (stored) setLogoUrl(stored);
  }, []);

  const handleDownloadAll = async () => {
    try {
      const zip = new JSZip();
      const folder = zip.folder('jso-editor-exports');

      if (!folder) return;

      images.forEach((img, index) => {
        const dataUrl = img.processedImage || img.preview;
        const data = dataUrl.split(',')[1];
        if (data) {
          const ext = img.type.split('/')[1] || 'png';
          folder.file(`image-${index + 1}.${ext}`, data, {
            base64: true,
          });
        }
      });

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'jso-editor-images.zip';
      a.click();
      URL.revokeObjectURL(url);

      toast.success('All images downloaded as ZIP');
    } catch (error) {
      toast.error('Failed to download images');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary to-beige-100">
      <Header onAdminClick={() => setShowAdminPanel(true)} logoUrl={logoUrl} />

      <div className="sticky top-16 z-40 bg-white border-b border-beige-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: 'upload', label: 'Upload', icon: '⬆️' },
              { id: 'edit', label: 'Magic Eraser', icon: '✨' },
              { id: 'watermark', label: 'Watermark', icon: '🔖' },
              { id: 'download', label: 'Download', icon: '⬇️' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 font-medium border-b-2 transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-primary'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'upload' && (
          <div className="space-y-6">
            <UploadArea />
            {images.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-accent mb-4">
                  📸 Uploaded Images ({images.length})
                </h2>
                <ImageGrid />
              </div>
            )}
          </div>
        )}

        {activeTab === 'edit' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <MagicEraser />
            </div>
            <div>
              <div className="bg-white rounded-xl p-4 shadow">
                <h3 className="font-semibold text-accent mb-3">💡 Magic Eraser Tips</h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Select brush size for precise control</li>
                  <li>• Draw over areas you want to remove</li>
                  <li>• Use lighter touches for blending</li>
                  <li>• Click Reset to start over</li>
                  <li>• Works best on solid backgrounds</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'watermark' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <WatermarkEditor />
            <div className="space-y-4">
              {watermarkSettings && (
                <div className="bg-white rounded-xl p-6 shadow">
                  <h3 className="font-semibold text-accent mb-4">👁️ Preview</h3>
                  <div className="bg-gray-100 rounded-lg p-8 text-center">
                    <p
                      style={{
                        fontSize: `${watermarkSettings.text?.fontSize || 48}px`,
                        color: watermarkSettings.text?.color || '#D4A574',
                        opacity: (watermarkSettings.text?.opacity || 50) / 100,
                      }}
                    >
                      {watermarkSettings.text?.content || 'Watermark Preview'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'download' && (
          <div className="space-y-4">
            {images.length > 0 ? (
              <>
                <div className="bg-primary text-white rounded-xl p-6 shadow">
                  <h2 className="text-2xl font-bold mb-2">✅ Ready to Download</h2>
                  <p className="text-white/80">{images.length} images ready for export</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={handleDownloadAll}
                    className="bg-white border-2 border-primary text-primary px-6 py-4 rounded-xl font-bold hover:bg-primary/5 transition"
                  >
                    📦 Download as ZIP
                  </button>
                  <button
                    onClick={() => {
                      images.forEach((img) => {
                        const link = document.createElement('a');
                        link.href = img.processedImage || img.preview;
                        link.download = img.name;
                        link.click();
                      });
                      toast.success('Downloading all images...');
                    }}
                    className="bg-primary text-white px-6 py-4 rounded-xl font-bold hover:bg-opacity-90 transition"
                  >
                    ⬇️ Download Individual Files
                  </button>
                </div>

                <ImageGrid />
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">Upload images first to download</p>
              </div>
            )}
          </div>
        )}
      </main>

      {showAdminPanel && (
        <div onClick={() => setShowAdminPanel(false)}>
          <div onClick={(e) => e.stopPropagation()}>
            <AdminPanel />
          </div>
        </div>
      )}
    </div>
  );
}
