'use client';
import React from 'react';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'subtle' | 'champagne' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const sizeStyles: Record<ButtonSize, string> = {
    sm: 'text-sm font-semibold px-3.5 py-2 min-h-[44px] gap-1.5 tracking-normal',
    md: 'text-[15px] font-semibold px-5 py-2.5 min-h-[44px] gap-2 tracking-normal',
    lg: 'text-[15px] font-semibold px-6 py-3 min-h-[46px] gap-2.5 tracking-normal',
  };

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      'bg-[#E9653B] text-white hover:bg-[#D4542B] border border-transparent shadow-xs active:scale-[0.99]',
    secondary:
      'bg-[#3E6665] text-white hover:bg-[#315250] border border-transparent shadow-xs active:scale-[0.99]',
    outline:
      'bg-white text-[#253331] border border-[#E4DED5] hover:bg-[#F2EDE5] hover:border-[#3E6665] shadow-2xs active:scale-[0.99]',
    subtle:
      'bg-transparent text-[#253331] hover:text-[#E9653B] hover:bg-[#F2EDE5] active:scale-[0.99]',
    champagne:
      'bg-[#E9653B] text-white hover:bg-[#D4542B] border border-transparent shadow-xs active:scale-[0.99]',
    danger:
      'bg-rose-700 text-white hover:bg-rose-800 border border-transparent shadow-xs active:scale-[0.99]',
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center font-sans rounded-[6px] transition-colors duration-150 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6665] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      <span className="whitespace-nowrap">{children}</span>
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};
