'use client';
import React from 'react';
import { OrderStatus } from '../../types';

export interface StatusBadgeProps {
  status: OrderStatus;
  size?: 'sm' | 'md';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  className = '',
}) => {
  const configs: Record<OrderStatus, { label: string; bg: string; text: string; border: string; dot: string }> = {
    submitted: {
      label: 'Đã gửi yêu cầu',
      bg: 'bg-stone-100',
      text: 'text-stone-800',
      border: 'border-stone-300',
      dot: 'bg-stone-500',
    },
    accepted: {
      label: 'Đã tiếp nhận',
      bg: 'bg-blue-50',
      text: 'text-blue-900',
      border: 'border-blue-200',
      dot: 'bg-blue-600',
    },
    in_production: {
      label: 'Đang sản xuất',
      bg: 'bg-[#F4F1EA]',
      text: 'text-[#0B0D0F]',
      border: 'border-[#C6A66A]/60',
      dot: 'bg-[#C6A66A]',
    },
    qa_review: {
      label: 'Kiểm duyệt QA 2 lớp',
      bg: 'bg-purple-50',
      text: 'text-purple-950',
      border: 'border-purple-200',
      dot: 'bg-purple-600',
    },
    delivered: {
      label: 'Đã bàn giao duyệt',
      bg: 'bg-cyan-50',
      text: 'text-cyan-950',
      border: 'border-cyan-200',
      dot: 'bg-cyan-600',
    },
    completed: {
      label: 'Hoàn tất nghiệm thu',
      bg: 'bg-emerald-50',
      text: 'text-emerald-950',
      border: 'border-emerald-200',
      dot: 'bg-emerald-600',
    },
  };

  const config = configs[status] || {
    label: status,
    bg: 'bg-stone-100',
    text: 'text-stone-800',
    border: 'border-stone-200',
    dot: 'bg-stone-400',
  };

  const sizeClass = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[4px] font-sans font-medium border whitespace-nowrap leading-none ${sizeClass} ${config.bg} ${config.text} ${config.border} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${config.dot}`} />
      <span>{config.label}</span>
    </span>
  );
};
