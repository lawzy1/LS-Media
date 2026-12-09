import React from 'react';
import { Button } from '../../../components/ui/Button';
import {
  PackageX,
  FileQuestion,
  AlertTriangle,
  WifiOff,
  ShieldAlert,
  Loader2,
  RotateCcw,
  Plus,
} from 'lucide-react';

export const EmptyOrdersState: React.FC<{ onOpenCreateOrder: () => void }> = ({
  onOpenCreateOrder,
}) => (
  <div className="p-12 text-center bg-white rounded-xl border border-[#E2E8E7] max-w-md mx-auto space-y-4 font-sans shadow-xs">
    <div className="w-12 h-12 rounded-full bg-[#F4F7F7] flex items-center justify-center mx-auto text-[#3E6665]">
      <PackageX className="w-6 h-6 text-[#E9653B]" />
    </div>
    <div className="space-y-1">
      <h3 className="font-bold text-base text-[#193332]">No orders placed yet</h3>
      <p className="text-xs text-[#3E6665]">
        You have not placed any photo editing or 3D rendering orders yet.
      </p>
    </div>
    <Button
      variant="primary"
      size="sm"
      onClick={onOpenCreateOrder}
      leftIcon={<Plus className="w-4 h-4" />}
    >
      Place First Order
    </Button>
  </div>
);

export const EmptyDeliverablesState: React.FC = () => (
  <div className="p-12 text-center bg-white rounded-xl border border-[#E2E8E7] max-w-md mx-auto space-y-3 font-sans shadow-xs">
    <div className="w-12 h-12 rounded-full bg-[#F4F7F7] flex items-center justify-center mx-auto text-[#3E6665]">
      <FileQuestion className="w-6 h-6 text-[#E9653B]" />
    </div>
    <h3 className="font-bold text-base text-[#193332]">No deliverables available</h3>
    <p className="text-xs text-[#3E6665]">
      Deliverables will appear here once QA inspection approves final batch renders.
    </p>
  </div>
);

export const ExpiredQuoteState: React.FC<{ onRefresh: () => void }> = ({ onRefresh }) => (
  <div className="p-6 rounded-xl bg-stone-50 border border-stone-200 text-stone-700 space-y-3 font-sans">
    <div className="flex items-center gap-2 text-[#193332] font-bold text-xs">
      <AlertTriangle className="w-4 h-4 text-amber-600" />
      <span>Quote validity period expired</span>
    </div>
    <p className="text-xs text-[#3E6665]">
      This quote has exceeded its standard 14-day validity period. Please request a refreshed rate calculation.
    </p>
    <Button
      variant="outline"
      size="xs"
      onClick={onRefresh}
      leftIcon={<RotateCcw className="w-3 h-3" />}
    >
      Refresh Quote
    </Button>
  </div>
);

export const LoadingStateView: React.FC = () => (
  <div className="p-16 flex flex-col items-center justify-center space-y-3 text-[#3E6665] font-sans">
    <Loader2 className="w-6 h-6 animate-spin text-[#E9653B]" />
    <span className="text-xs font-mono">Syncing client portal data...</span>
  </div>
);

export const OfflineErrorState: React.FC<{ onRetry: () => void }> = ({ onRetry }) => (
  <div className="p-8 text-center bg-rose-50/50 rounded-xl border border-rose-200 max-w-md mx-auto space-y-3 font-sans">
    <WifiOff className="w-8 h-8 text-rose-500 mx-auto" />
    <h3 className="font-bold text-sm text-rose-900">Connection interrupted</h3>
    <p className="text-xs text-rose-700">
      Unable to reach server. Please verify network connectivity and retry.
    </p>
    <Button
      variant="outline"
      size="sm"
      onClick={onRetry}
      leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
    >
      Retry Connection
    </Button>
  </div>
);

export const PermissionDeniedView: React.FC<{ message?: string }> = ({ message }) => (
  <div className="p-12 text-center bg-white rounded-xl border border-[#E2E8E7] max-w-md mx-auto space-y-3 font-sans shadow-xs">
    <ShieldAlert className="w-10 h-10 text-stone-400 mx-auto" />
    <h3 className="font-bold text-base text-[#193332]">Access Restricted</h3>
    <p className="text-xs text-[#3E6665]">
      {message || 'Your account role does not have permission to view or execute this action.'}
    </p>
  </div>
);
