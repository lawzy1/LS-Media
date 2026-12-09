'use client';
import React from 'react';
import { Loader2, FolderOpen, AlertOctagon, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export interface LoadingStateProps {
  message?: string;
  className?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Đang tải dữ liệu sản xuất...',
  className = '',
}) => {
  return (
    <div className={`py-12 px-4 flex flex-col items-center justify-center text-center font-sans space-y-3 ${className}`}>
      <div className="w-10 h-10 rounded-full border border-stone-200 bg-white flex items-center justify-center shadow-2xs">
        <Loader2 className="w-5 h-5 text-[#C6A66A] animate-spin" />
      </div>
      <p className="text-xs text-stone-500 font-medium tracking-wide">{message}</p>
    </div>
  );
};

export interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Chưa có mục nào',
  description = 'Hiện tại chưa có dữ liệu trong danh mục này hoặc chưa có đơn hàng tương ứng.',
  icon,
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div className={`py-12 px-6 rounded-[6px] border border-dashed border-stone-300 bg-[#FAF9F6] text-center font-sans flex flex-col items-center justify-center max-w-lg mx-auto ${className}`}>
      <div className="w-12 h-12 rounded-[6px] bg-stone-200/70 text-stone-500 flex items-center justify-center mb-3">
        {icon || <FolderOpen className="w-6 h-6" />}
      </div>
      <h4 className="text-sm font-semibold text-stone-900 mb-1">{title}</h4>
      <p className="text-xs text-stone-500 max-w-sm mb-4 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Đã xảy ra lỗi gián đoạn',
  description = 'Không thể đồng bộ dữ liệu vào lúc này. Vui lòng thử lại hoặc liên hệ điều phối viên.',
  onRetry,
  className = '',
}) => {
  return (
    <div className={`py-12 px-6 rounded-[6px] border border-rose-200 bg-rose-50/50 text-center font-sans flex flex-col items-center justify-center max-w-lg mx-auto ${className}`}>
      <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center mb-3">
        <AlertOctagon className="w-6 h-6" />
      </div>
      <h4 className="text-sm font-semibold text-rose-950 mb-1">{title}</h4>
      <p className="text-xs text-rose-700/90 max-w-sm mb-4 leading-relaxed">{description}</p>
      {onRetry && (
        <Button
          variant="secondary"
          size="sm"
          onClick={onRetry}
          leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
        >
          Thử kết nối lại
        </Button>
      )}
    </div>
  );
};
