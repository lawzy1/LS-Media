'use client';
import React from 'react';
import { CheckCircle2, FileText, AlertCircle, X } from 'lucide-react';

export interface UploadProgressProps {
  fileName: string;
  fileSize?: string;
  progress: number; // 0 to 100
  status?: 'uploading' | 'completed' | 'error';
  errorMessage?: string;
  onCancel?: () => void;
  className?: string;
}

export const UploadProgress: React.FC<UploadProgressProps> = ({
  fileName,
  fileSize,
  progress,
  status = 'uploading',
  errorMessage,
  onCancel,
  className = '',
}) => {
  const isCompleted = status === 'completed' || progress >= 100;
  const isError = status === 'error';

  return (
    <div
      className={`p-4 rounded-[6px] border bg-white text-xs font-sans space-y-2.5 transition-all shadow-2xs ${
        isError ? 'border-rose-300' : isCompleted ? 'border-emerald-200' : 'border-stone-200'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-8 h-8 rounded-[4px] flex items-center justify-center shrink-0 ${
              isError
                ? 'bg-rose-100 text-rose-700'
                : isCompleted
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-stone-100 text-stone-700'
            }`}
          >
            {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-stone-900 truncate">{fileName}</p>
            {fileSize && <p className="text-[11px] text-stone-500">{fileSize}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono font-semibold text-[11px] text-stone-700">
            {isError ? 'Lỗi' : isCompleted ? '100%' : `${Math.round(progress)}%`}
          </span>
          {onCancel && !isCompleted && (
            <button
              onClick={onCancel}
              className="text-stone-400 hover:text-stone-700 p-1 rounded cursor-pointer"
              title="Hủy"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Progress Track */}
      <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-200 ${
            isError ? 'bg-rose-500' : isCompleted ? 'bg-emerald-600' : 'bg-[#C6A66A]'
          }`}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>

      {isError ? (
        <p className="text-[11px] text-rose-600 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{errorMessage || 'Tải tệp không thành công.'}</span>
        </p>
      ) : (
        <p className="text-[10px] text-stone-500 italic">
          * Dữ liệu tệp chỉ giữ tạm trong phiên trình duyệt, không lưu lên máy chủ ngoài.
        </p>
      )}
    </div>
  );
};
