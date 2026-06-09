'use client';

import React from 'react';
import { Settings } from 'lucide-react';

interface HeaderProps {
  onAdminClick?: () => void;
  logoUrl?: string;
}

export const Header: React.FC<HeaderProps> = ({ onAdminClick, logoUrl }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-beige-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {logoUrl && (
            <img src={logoUrl} alt="JewelsEVO" className="h-10 w-auto" />
          )}
          <div>
            <h1 className="text-2xl font-bold text-primary">JSO Editor</h1>
            <p className="text-xs text-gray-500">Premium Image Editing</p>
          </div>
        </div>

        {onAdminClick && (
          <button
            onClick={onAdminClick}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition"
          >
            <Settings className="h-4 w-4" />
            Admin
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
