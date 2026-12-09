import React from 'react';
import { Order, ClientQuote } from '../../../types';
import { CLIENT_ORGANIZATIONS } from '../../../data/clientPortalData';
import { Button } from '../../../components/ui/Button';
import {
  Clock,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Eye,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { ClientTab } from './ClientNavigation';

interface OverviewTabProps {
  orders: Order[];
  quotes: ClientQuote[];
  activeOrgId: string;
  userPermissions: {
    name: string;
    role: string;
    canViewBilling: boolean;
  };
  onNavigateTab: (tab: ClientTab) => void;
  onSelectOrder: (order: Order) => void;
  onFilterStatus: (status: string) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  orders,
  quotes,
  activeOrgId,
  userPermissions,
  onNavigateTab,
  onSelectOrder,
  onFilterStatus,
}) => {
  const currentOrg =
    CLIENT_ORGANIZATIONS.find((o) => o.id === activeOrgId) || CLIENT_ORGANIZATIONS[0];

  // 1. Action Required Tasks
  const pendingQuotes = quotes.filter((q) => q.status === 'pending_approval');
  const reviewPreviewOrders = orders.filter((o) => o.actionRequired === 'review_previews');
  const paymentDueOrders = orders.filter((o) => o.paymentStatus === 'unpaid');
  const missingFilesOrders = orders.filter((o) => o.actionRequired === 'missing_files');

  const totalActionRequired =
    pendingQuotes.length +
    reviewPreviewOrders.length +
    paymentDueOrders.length +
    missingFilesOrders.length;

  // 2. Direct production stats
  const countInProduction = orders.filter(
    (o) => o.status === 'in_production' || o.status === 'submitted'
  ).length;

  const countPendingReview = orders.filter(
    (o) => o.status === 'qa_review' || o.actionRequired === 'review_previews'
  ).length;

  const countCompleted = orders.filter(
    (o) => o.status === 'completed' || o.status === 'delivered'
  ).length;

  return (
    <div className="space-y-8 font-sans">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E2E8E7]">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#3E6665]">
            <Building2 className="w-3.5 h-3.5 text-[#E9653B]" />
            <span>{currentOrg.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#193332]">
            Welcome back, {userPermissions.name}
          </h1>
          <p className="text-xs text-[#3E6665]">
            Real estate visual production workspace and listing deliverable tracker.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigateTab('orders')}
          >
            All Orders ({orders.length})
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigateTab('quotes')}
          >
            Quotes ({pendingQuotes.length} pending)
          </Button>
        </div>
      </div>

      {/* 2. Action Required Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E9653B] animate-pulse" />
            <h2 className="text-base font-bold text-[#193332]">
              Action Required ({totalActionRequired})
            </h2>
          </div>
          <span className="text-xs text-[#3E6665]">
            Items awaiting your review or confirmation
          </span>
        </div>

        {totalActionRequired === 0 ? (
          <div className="p-6 rounded-xl bg-white border border-[#E2E8E7] text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <p className="text-xs font-semibold text-[#193332]">
              All items are running smoothly on schedule!
            </p>
            <p className="text-xs text-[#3E6665]">
              No pending quotes, missing files, or previews awaiting your feedback.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Quote Approval Task */}
            {pendingQuotes.map((q) => (
              <div
                key={q.id}
                className="p-4 rounded-xl bg-white border-l-4 border-l-[#E9653B] border border-[#E2E8E7] shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#E9653B] block">
                      Approve Quote &bull; {q.quoteCode}
                    </span>
                    <h3 className="text-xs font-bold text-[#193332]">{q.projectName}</h3>
                  </div>
                  <span className="text-xs font-bold text-[#193332]">
                    &euro;{q.subtotalEUR.toLocaleString()}
                  </span>
                </div>

                <p className="text-[11px] text-[#3E6665] line-clamp-2">
                  {q.scopeSummary[0]}
                </p>

                <div className="pt-2 border-t border-[#E2E8E7] flex items-center justify-between">
                  <span className="text-[11px] text-rose-600 font-medium">
                    Valid until: {q.validUntil}
                  </span>
                  <button
                    onClick={() => onNavigateTab('quotes')}
                    className="text-xs font-semibold text-[#E9653B] hover:text-[#193332] flex items-center gap-1 cursor-pointer"
                  >
                    <span>Review &amp; Approve</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}

            {/* Review Previews Task */}
            {reviewPreviewOrders.map((ord) => (
              <div
                key={ord.id}
                className="p-4 rounded-xl bg-white border-l-4 border-l-amber-500 border border-[#E2E8E7] shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-amber-700 block">
                      Review Previews &bull; {ord.orderCode}
                    </span>
                    <h3 className="text-xs font-bold text-[#193332]">{ord.projectName}</h3>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                    {ord.deliveredAssets || 0}/{ord.totalAssets} files ready
                  </span>
                </div>

                <p className="text-[11px] text-[#3E6665] line-clamp-2">
                  {ord.internalNote || 'Production has delivered initial drafts for angle and lighting inspection.'}
                </p>

                <div className="pt-2 border-t border-[#E2E8E7] flex items-center justify-between">
                  <span className="text-[11px] text-[#3E6665]">
                    Revision: {ord.revisionRound} / 2 rounds included
                  </span>
                  <button
                    onClick={() => {
                      onSelectOrder(ord);
                      onNavigateTab('orders');
                    }}
                    className="text-xs font-semibold text-amber-800 hover:text-stone-900 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Inspect Previews</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}

            {/* Missing Files Task */}
            {missingFilesOrders.map((ord) => (
              <div
                key={ord.id}
                className="p-4 rounded-xl bg-white border-l-4 border-l-rose-500 border border-[#E2E8E7] shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-rose-700 block">
                      Upload Files &bull; {ord.orderCode}
                    </span>
                    <h3 className="text-xs font-bold text-[#193332]">{ord.projectName}</h3>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-800 border border-rose-200">
                    Missing RAW Files
                  </span>
                </div>

                <p className="text-[11px] text-[#3E6665] line-clamp-2">
                  Production requires additional exposure brackets or floor plan sketches.
                </p>

                <div className="pt-2 border-t border-[#E2E8E7] flex items-center justify-between">
                  <span className="text-[11px] text-rose-600 font-medium">SLA paused</span>
                  <button
                    onClick={() => {
                      onSelectOrder(ord);
                      onNavigateTab('orders');
                    }}
                    className="text-xs font-semibold text-rose-800 hover:text-stone-900 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Upload files</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}

            {/* Payment Due Task */}
            {userPermissions.canViewBilling &&
              paymentDueOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-4 rounded-xl bg-white border-l-4 border-l-[#3E6665] border border-[#E2E8E7] shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#3E6665] block">
                        Invoice Pending &bull; {ord.orderCode}
                      </span>
                      <h3 className="text-xs font-bold text-[#193332]">{ord.projectName}</h3>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-100 text-stone-800 border border-stone-200">
                      Unpaid
                    </span>
                  </div>

                  <p className="text-[11px] text-[#3E6665]">
                    Invoice ready under B2B Reverse Charge terms.
                  </p>

                  <div className="pt-2 border-t border-[#E2E8E7] flex items-center justify-between">
                    <span className="text-[11px] text-[#3E6665]">Net 30 terms</span>
                    <button
                      onClick={() => onNavigateTab('billing')}
                      className="text-xs font-semibold text-[#193332] hover:text-[#E9653B] flex items-center gap-1 cursor-pointer"
                    >
                      <span>View Invoice</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </section>

      {/* 3. Production Status Metrics */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#193332]">Production Pipeline</h2>
          <span className="text-xs text-[#3E6665]">Live order count</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Card 1: In Production */}
          <button
            type="button"
            onClick={() => {
              onFilterStatus('in_production');
              onNavigateTab('orders');
            }}
            className="p-5 rounded-xl bg-white border border-[#E2E8E7] hover:border-[#E9653B] transition-all text-left shadow-xs group cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#3E6665]">
                In Production
              </span>
              <Clock className="w-4 h-4 text-[#3E6665] group-hover:text-[#E9653B] transition-colors" />
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-[#193332]">{countInProduction}</span>
              <span className="text-xs text-[#3E6665]">active</span>
            </div>
            <div className="mt-3 pt-2 border-t border-[#E2E8E7] flex items-center justify-between text-[11px] text-[#3E6665]">
              <span>Editing &amp; Rendering</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#3E6665] group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

          {/* Card 2: QA Review */}
          <button
            type="button"
            onClick={() => {
              onFilterStatus('qa_review');
              onNavigateTab('orders');
            }}
            className="p-5 rounded-xl bg-white border border-[#E2E8E7] hover:border-[#E9653B] transition-all text-left shadow-xs group cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#3E6665]">
                QA Review
              </span>
              <Eye className="w-4 h-4 text-[#3E6665] group-hover:text-[#E9653B] transition-colors" />
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-[#193332]">{countPendingReview}</span>
              <span className="text-xs text-[#3E6665]">orders</span>
            </div>
            <div className="mt-3 pt-2 border-t border-[#E2E8E7] flex items-center justify-between text-[11px] text-[#3E6665]">
              <span>Inspection &amp; Previews</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#3E6665] group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

          {/* Card 3: Delivered */}
          <button
            type="button"
            onClick={() => {
              onFilterStatus('completed');
              onNavigateTab('orders');
            }}
            className="p-5 rounded-xl bg-white border border-[#E2E8E7] hover:border-[#E9653B] transition-all text-left shadow-xs group cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#3E6665]">
                Deliverables Ready
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600 group-hover:text-emerald-700 transition-colors" />
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-emerald-900">{countCompleted}</span>
              <span className="text-xs text-[#3E6665]">completed</span>
            </div>
            <div className="mt-3 pt-2 border-t border-[#E2E8E7] flex items-center justify-between text-[11px] text-[#3E6665]">
              <span>Ready for download</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#3E6665] group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </section>

      {/* 4. SLA Commitment footer */}
      <div className="p-4 rounded-xl bg-white border border-[#E2E8E7] text-xs text-[#3E6665] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#E9653B] shrink-0" />
          <span>
            Every order is protected by our guaranteed <strong>24h turnaround SLA</strong> and 2 revision rounds.
          </span>
        </div>
        <span className="text-[10px] text-[#3E6665] shrink-0">
          Server time: CET / Local: {Intl.DateTimeFormat().resolvedOptions().timeZone}
        </span>
      </div>
    </div>
  );
};
