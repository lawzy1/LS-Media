'use client';
import React from 'react';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="public-site-wrapper min-h-screen flex flex-col bg-[#FAF8F4] text-[#253331] selection:bg-[#E9653B] selection:text-white antialiased">
      <PublicHeader />
      <main className="flex-1">
        {children}
      </main>
      <PublicFooter />
    </div>
  );
};
