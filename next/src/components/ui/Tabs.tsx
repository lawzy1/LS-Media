'use client';
import React from 'react';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTabId: string;
  onChange: (tabId: string) => void;
  variant?: 'underline' | 'pill';
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTabId,
  onChange,
  variant = 'underline',
  className = '',
}) => {
  return (
    <div
      role="tablist"
      className={`flex items-center gap-1 overflow-x-auto select-none ${
        variant === 'underline' ? 'border-b border-stone-200' : 'bg-[#F4F1EA] p-1 rounded-[6px] border border-stone-300'
      } ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;

        if (variant === 'pill') {
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              disabled={tab.disabled}
              onClick={() => onChange(tab.id)}
              className={`px-3.5 py-1.5 rounded-[4px] text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A] ${
                isActive
                  ? 'bg-[#0B0D0F] text-[#FAF9F6] shadow-xs'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-white/60'
              } ${tab.disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                    isActive ? 'bg-[#C6A66A] text-[#0B0D0F]' : 'bg-stone-300 text-stone-700'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        }

        // Variant: Underline với nét champagne tinh tế khi active
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            disabled={tab.disabled}
            onClick={() => onChange(tab.id)}
            className={`px-4 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-all duration-200 cursor-pointer flex items-center gap-1.5 -mb-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A] ${
              isActive
                ? 'border-[#C6A66A] text-[#0B0D0F]'
                : 'border-transparent text-stone-500 hover:text-stone-800 hover:border-stone-300'
            } ${tab.disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                  isActive ? 'bg-[#F4F1EA] text-[#8E7040]' : 'bg-stone-100 text-stone-500'
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
