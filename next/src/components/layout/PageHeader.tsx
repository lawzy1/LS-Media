'use client';
import { Tr } from '../ui/Tr';
import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  backgroundImage?: string;
  markets?: string;
  className?: string;
  compact?: boolean; // task pages (order flow): smaller title, less padding
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  backgroundImage,
  markets,
  className = '',
  compact = false,
}) => {
  return (
    <header className={`relative w-full ${className}`}>
      {/* Background image & gradient for Portfolio */}
      {backgroundImage && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div
            className="absolute right-0 top-0 w-3/4 sm:w-2/3 md:w-[72%] h-full bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(90deg, #FAF8F4 0%, rgba(250,248,244,0.98) 12%, rgba(250,248,244,0.6) 32%, rgba(250,248,244,0.08) 60%, rgba(250,248,244,0) 100%), url("${backgroundImage}")`,
            }}
          />
          <div className="absolute left-0 bottom-0 w-full h-8 bg-gradient-to-t from-[#FAF8F4] to-transparent" />
        </div>
      )}

      {/* Main Content Container with Aligned Bottom Divider */}
      <div className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 ${compact ? 'pt-10 sm:pt-12 pb-4 sm:pb-5' : 'pt-10 sm:pt-14 pb-8 sm:pb-10'}`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4DED5]">
          <div className="max-w-3xl space-y-3.5">
            {/* compact uses ! utilities: the global editorial h1 rule is unlayered and would otherwise win */}
            <h1 className={`font-editorial ${compact ? 'text-[34px]! sm:text-[42px]! lg:text-[48px]!' : 'text-[36px] sm:text-[46px] lg:text-[58px]'} font-semibold tracking-[-0.025em] leading-[1.08] text-[#1f3734]`}>
              <Tr>{title}</Tr>
            </h1>
            <div className="flex items-center gap-3.5 pt-1">
              <span
                className="w-5 sm:w-6 h-[2px] bg-[#D96D47] shrink-0"
                aria-hidden="true"
              />
              <p className="font-['Manrope',sans-serif] text-[14px] sm:text-[15px] lg:text-[16px] font-normal leading-[1.6] text-[#5E6461]">
                <Tr>{subtitle}</Tr>
              </p>
            </div>
          </div>

          {markets && (
            <div className={`shrink-0 text-[10px] sm:text-[11px] font-bold tracking-[0.2em] font-['Manrope',sans-serif] text-[#1f3734] flex items-center gap-2 ${backgroundImage ? 'bg-[#FAF8F4]/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-xs' : 'pb-1'}`}>
              <span className="text-[#D96D47] text-base leading-none select-none">—</span>
              <span><Tr>{markets}</Tr></span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
