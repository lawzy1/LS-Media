'use client';
import React from 'react';
import { AlertCircle } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  id,
  className = '',
  disabled,
  ...props
}) => {
  const inputId = id || (label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

  return (
    <div className="w-full space-y-1.5 text-left font-sans">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-stone-800 tracking-wide"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3.5 pointer-events-none text-stone-400 flex items-center">
            {leftIcon}
          </div>
        )}

        <input
          id={inputId}
          disabled={disabled}
          className={`w-full rounded-[6px] border bg-white text-stone-900 text-xs sm:text-sm px-3.5 py-2.5 min-h-[44px] transition-all duration-200 placeholder:text-stone-400 focus:outline-none focus:ring-2 disabled:bg-stone-100 disabled:text-stone-400 disabled:cursor-not-allowed ${
            leftIcon ? 'pl-10' : ''
          } ${rightIcon || error ? 'pr-10' : ''} ${
            error
              ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-200'
              : 'border-stone-300 focus:border-stone-900 focus:ring-[#C6A66A]/30'
          } ${className}`}
          {...props}
        />

        {error ? (
          <div className="absolute right-3 pointer-events-none text-rose-500 flex items-center">
            <AlertCircle className="w-4 h-4" />
          </div>
        ) : (
          rightIcon && (
            <div className="absolute right-3.5 pointer-events-none text-stone-400 flex items-center">
              {rightIcon}
            </div>
          )
        )}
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

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  helperText,
  id,
  className = '',
  disabled,
  rows = 3,
  ...props
}) => {
  const textareaId = id || (label ? `textarea-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined);

  return (
    <div className="w-full space-y-1.5 text-left font-sans">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-xs font-semibold text-stone-800 tracking-wide"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        disabled={disabled}
        className={`w-full rounded-[6px] border bg-white text-stone-900 text-xs sm:text-sm p-3.5 transition-all duration-200 placeholder:text-stone-400 focus:outline-none focus:ring-2 disabled:bg-stone-100 disabled:text-stone-400 disabled:cursor-not-allowed ${
          error
            ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-200'
            : 'border-stone-300 focus:border-stone-900 focus:ring-[#C6A66A]/30'
        } ${className}`}
        {...props}
      />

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
