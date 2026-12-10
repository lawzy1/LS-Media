'use client';
import { media } from '../../lib/media';
import React from 'react';

interface BrandLogoProps {
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

/**
 * LS Media Official Brand Logo
 * Restored to use the original official image asset (/assets/logo-trimmed.png)
 * Preserves exact proportions, original brand colors, without recreating via fonts or code.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  theme = 'light',
  size = 'md',
  showText = false,
  className = '',
}) => {
  // Sizing matrix for the official logo asset
  const sizeStyles = {
    sm: {
      imgClass: 'h-6 sm:h-7 w-auto',
      textClass: 'text-[17px]',
      gapClass: 'gap-2',
    },
    md: {
      imgClass: 'h-8 sm:h-9 w-auto',
      textClass: 'text-[20px] sm:text-[22px]',
      gapClass: 'gap-2.5 sm:gap-3',
    },
    lg: {
      imgClass: 'h-10 sm:h-12 w-auto',
      textClass: 'text-[24px] sm:text-[28px]',
      gapClass: 'gap-3',
    },
    xl: {
      imgClass: 'h-14 sm:h-16 w-auto',
      textClass: 'text-[32px]',
      gapClass: 'gap-3.5',
    },
  }[size];

  return (
    <div className={`flex items-center ${sizeStyles.gapClass} select-none ${className}`}>
      {/* Official LS Media Logo Image Asset */}
      <img
        src={media("/assets/logo-trimmed.png")}
        onError={(e) => {
          // Fallback to official square canvas asset if needed
          const target = e.currentTarget;
          if (target.src.indexOf('logo-trimmed') !== -1) {
            target.src = media('/assets/LS media-logo-02.png');
          }
        }}
        alt="LS Media"
        width={641}
        height={561}
        className={`shrink-0 object-contain ${sizeStyles.imgClass}`}
      />

      {/* Brand wordmark if text display is explicitly toggled */}
      {showText && (
        <span
          className={`font-['Josefin_Sans',sans-serif] font-semibold tracking-wider uppercase leading-none ${
            sizeStyles.textClass
          } ${theme === 'dark' ? 'text-white' : 'text-[#1f3734]'}`}
        >
          LS MEDIA
        </span>
      )}
    </div>
  );
};
