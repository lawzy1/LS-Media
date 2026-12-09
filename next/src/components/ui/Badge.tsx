'use client';
import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'champagne' | 'dark' | 'outline' | 'success' | 'warning';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  const variantClasses = {
    default: 'bg-[#F4F1EA] text-stone-700 border border-stone-200/80',
    champagne: 'bg-[#F4F1EA] text-[#8E7040] border border-[#C6A66A]/40 font-semibold',
    dark: 'bg-[#0B0D0F] text-[#FAF9F6] border border-stone-800 font-medium',
    outline: 'bg-transparent text-stone-700 border border-stone-300 font-medium',
    success: 'bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-medium',
    warning: 'bg-amber-50 text-amber-800 border border-amber-200/80 font-medium',
  };

  return (
    <span
      className={`inline-flex items-center rounded-[4px] whitespace-nowrap font-mono tracking-wider ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
