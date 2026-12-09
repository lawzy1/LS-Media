'use client';
import React from 'react';
import { AlertCircle, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
}

export const Select: React.FC<SelectProps> = ({
  label,
  error,
  helperText,
  options,
  id,
  className = '',
  disabled,
  ...props
}) => {
  const selectId = id || (label ? `select-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

  return (
    <div className="w-full space-y-1.5 text-left font-sans">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-xs font-semibold text-stone-800 tracking-wide"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <select
          id={selectId}
          disabled={disabled}
          className={`w-full appearance-none rounded-[6px] border bg-white text-stone-900 text-xs sm:text-sm pl-3.5 pr-10 py-2.5 min-h-[44px] transition-all duration-200 focus:outline-none focus:ring-2 disabled:bg-stone-100 disabled:text-stone-400 disabled:cursor-not-allowed ${
            error
              ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-200'
              : 'border-stone-300 focus:border-stone-900 focus:ring-[#C6A66A]/30'
          } ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>

        <div className="absolute right-3.5 pointer-events-none text-stone-500 flex items-center">
          {error ? <AlertCircle className="w-4 h-4 text-rose-500" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </div>

      {error ? (
        <p className="text-[11px] font-medium text-rose-600 flex items-center gap-1 mt-1">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-[11px] text-stone-500 mt-1">{helperText}</p>
      ) : null}
    </div>
  );
};

export interface CategoryPillProps {
  label: string;
  isActive?: boolean;
  count?: number;
  onClick?: () => void;
  className?: string;
}

/**
 * Thẻ lọc danh mục hoặc phân đoạn khách hàng
 * Nguyên tắc: Text nằm trên ĐÚNG 1 dòng (không ngắt dòng / hyphenated), bo góc nhẹ 6px
 */
export const CategoryPill: React.FC<CategoryPillProps> = ({
  label,
  isActive = false,
  count,
  onClick,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[6px] text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A] ${
        isActive
          ? 'bg-[#0B0D0F] text-[#FAF9F6] shadow-xs border border-stone-800'
          : 'bg-[#F4F1EA] text-stone-700 hover:bg-stone-200/80 border border-stone-300/80'
      } ${className}`}
    >
      <span className="leading-none">{label}</span>
      {count !== undefined && (
        <span
          className={`text-[10px] font-bold px-1.5 py-0.5 rounded leading-none ${
            isActive ? 'bg-[#C6A66A] text-[#0B0D0F]' : 'bg-stone-300 text-stone-700'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
};
