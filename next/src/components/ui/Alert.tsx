'use client';
import React from 'react';
import { Info, AlertTriangle, AlertCircle, CheckCircle2, ShieldAlert } from 'lucide-react';

export type AlertType = 'info' | 'warning' | 'error' | 'success' | 'simulation';

export interface AlertProps {
  type?: AlertType;
  title?: string;
  children: React.ReactNode;
  className?: string;
  onClose?: () => void;
}

export const Alert: React.FC<AlertProps> = ({
  type = 'info',
  title,
  children,
  className = '',
  onClose,
}) => {
  const configs: Record<
    AlertType,
    { bg: string; border: string; text: string; titleColor: string; icon: React.ReactNode }
  > = {
    info: {
      bg: 'bg-stone-100',
      border: 'border-stone-300',
      text: 'text-stone-700',
      titleColor: 'text-stone-900',
      icon: <Info className="w-4 h-4 text-stone-600 shrink-0 mt-0.5" />,
    },
    warning: {
      bg: 'bg-[#F4F1EA]',
      border: 'border-[#C6A66A]/60',
      text: 'text-stone-800',
      titleColor: 'text-[#8E7040]',
      icon: <AlertTriangle className="w-4 h-4 text-[#8E7040] shrink-0 mt-0.5" />,
    },
    error: {
      bg: 'bg-rose-50',
      border: 'border-rose-200',
      text: 'text-rose-800',
      titleColor: 'text-rose-950',
      icon: <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />,
    },
    success: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-800',
      titleColor: 'text-emerald-950',
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />,
    },
    simulation: {
      bg: 'bg-[#14171A]',
      border: 'border-[#C6A66A]/40',
      text: 'text-stone-300',
      titleColor: 'text-[#E8D5A8]',
      icon: <ShieldAlert className="w-4 h-4 text-[#C6A66A] shrink-0 mt-0.5" />,
    },
  };

  const config = configs[type];

  return (
    <div
      role="alert"
      className={`rounded-[6px] border p-4 text-xs leading-relaxed flex items-start gap-3 transition-all ${config.bg} ${config.border} ${className}`}
    >
      {config.icon}
      <div className="flex-1 min-w-0">
        {title && (
          <div className={`font-semibold text-xs mb-1 ${config.titleColor}`}>
            {type === 'simulation' ? `[MÔ PHỎNG NGUYÊN MẪU] ${title}` : title}
          </div>
        )}
        <div className={config.text}>{children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-stone-400 hover:text-stone-700 text-xs font-bold px-1.5 py-0.5 rounded cursor-pointer"
          aria-label="Đóng thông báo"
        >
          ✕
        </button>
      )}
    </div>
  );
};
