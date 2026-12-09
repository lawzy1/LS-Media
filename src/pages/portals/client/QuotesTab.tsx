import React, { useState } from 'react';
import { ClientQuote } from '../../../types';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import {
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  AlertTriangle,
  Check,
  X,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';

interface QuotesTabProps {
  quotes: ClientQuote[];
  canApprove: boolean;
  onUpdateQuoteStatus: (quoteId: string, status: ClientQuote['status'], note?: string) => void;
}

export const QuotesTab: React.FC<QuotesTabProps> = ({
  quotes,
  canApprove,
  onUpdateQuoteStatus,
}) => {
  const [selectedQuote, setSelectedQuote] = useState<ClientQuote | null>(null);
  const [actionType, setActionType] = useState<'approve' | 'decline' | 'revision' | null>(null);
  const [revisionFeedback, setRevisionFeedback] = useState('');

  const handleActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQuote || !actionType) return;

    if (actionType === 'approve') {
      onUpdateQuoteStatus(selectedQuote.id, 'approved');
    } else if (actionType === 'decline') {
      onUpdateQuoteStatus(selectedQuote.id, 'declined', revisionFeedback);
    } else if (actionType === 'revision') {
      onUpdateQuoteStatus(selectedQuote.id, 'revision_requested', revisionFeedback);
    }

    setSelectedQuote(null);
    setActionType(null);
    setRevisionFeedback('');
  };

  const getStatusBadge = (status: ClientQuote['status']) => {
    switch (status) {
      case 'approved':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Approved
          </span>
        );
      case 'pending_approval':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Pending Review
          </span>
        );
      case 'revision_requested':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-50 text-blue-800 border border-blue-200 flex items-center gap-1">
            <RotateCcw className="w-3 h-3" /> Adjustment Requested
          </span>
        );
      case 'declined':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-rose-50 text-rose-800 border border-rose-200 flex items-center gap-1">
            <XCircle className="w-3 h-3" /> Declined
          </span>
        );
      case 'expired':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-stone-100 text-stone-600 border border-stone-300 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> Expired
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#193332]">Project Quotes</h1>
          <p className="text-xs text-[#3E6665]">
            Itemized proposals with confirmed scope, timeline, and B2B reverse charge terms.
          </p>
        </div>
      </div>

      {/* Quotes Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quotes.map((quote) => (
          <div
            key={quote.id}
            className="rounded-xl border border-[#E2E8E7] bg-white p-5 space-y-4 shadow-xs flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#3E6665] block">
                    {quote.quoteCode} &bull; Valid until {quote.validUntil}
                  </span>
                  <h3 className="text-base font-bold text-[#193332] mt-0.5">
                    {quote.projectName}
                  </h3>
                </div>
                {getStatusBadge(quote.status)}
              </div>

              {/* Price summary */}
              <div className="p-3 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7] flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#3E6665] uppercase font-bold block">
                    Total (excl. VAT)
                  </span>
                  <span className="text-xl font-bold text-[#193332]">
                    &euro;{quote.subtotalEUR.toLocaleString()}
                  </span>
                </div>
                <div className="text-right text-[11px] text-[#3E6665]">
                  <span>Timeline: <strong>{quote.estimatedDays} business days</strong></span>
                  <span className="block text-[10px] text-stone-400">2 revision rounds included</span>
                </div>
              </div>

              {/* Scope items */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] uppercase font-bold text-[#193332] block">
                  Scope of Work:
                </span>
                <ul className="space-y-1 text-xs text-[#3E6665]">
                  {quote.scopeSummary.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#E9653B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-[#E2E8E7] flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#3E6665]">
                {canApprove ? 'Authorized to approve' : 'View-only access'}
              </span>

              <div className="flex items-center gap-2">
                {quote.status === 'pending_approval' && canApprove && (
                  <>
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => {
                        setSelectedQuote(quote);
                        setActionType('revision');
                      }}
                    >
                      Request adjustments
                    </Button>
                    <Button
                      variant="primary"
                      size="xs"
                      onClick={() => {
                        setSelectedQuote(quote);
                        setActionType('approve');
                      }}
                      leftIcon={<Check className="w-3.5 h-3.5" />}
                    >
                      Approve Quote
                    </Button>
                  </>
                )}
                {quote.status !== 'pending_approval' && (
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => {
                      alert(`Quote ${quote.quoteCode} details loaded.`);
                    }}
                  >
                    View Details
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Modal (Approve / Revision / Decline) */}
      {selectedQuote && actionType && (
        <Modal
          isOpen={true}
          onClose={() => {
            setSelectedQuote(null);
            setActionType(null);
          }}
          title={
            actionType === 'approve'
              ? `Approve Quote ${selectedQuote.quoteCode}`
              : `Request Revision for ${selectedQuote.quoteCode}`
          }
          size="md"
        >
          <form onSubmit={handleActionSubmit} className="space-y-4 text-xs font-sans text-[#193332]">
            {actionType === 'approve' ? (
              <div className="space-y-3">
                <p className="text-xs text-[#3E6665]">
                  You are approving quote <strong>{selectedQuote.quoteCode}</strong> for <strong>{selectedQuote.projectName}</strong> at <strong>&euro;{selectedQuote.subtotalEUR.toLocaleString()}</strong>.
                </p>
                <div className="p-3 rounded-lg bg-[#F4F7F7] border border-[#E2E8E7] text-[11px] text-[#3E6665] space-y-1">
                  <div className="flex items-center gap-2 font-bold text-[#193332]">
                    <ShieldCheck className="w-4 h-4 text-[#E9653B]" />
                    <span>Locked Terms:</span>
                  </div>
                  <p>&bull; 2 revision rounds included per deliverable</p>
                  <p>&bull; B2B EU reverse charge invoice issued upon milestone completion</p>
                  <p>&bull; Production turnaround starts upon receipt of complete raw files</p>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="font-bold text-[#193332] block">
                  Please specify requested scope or pricing adjustments:
                </label>
                <textarea
                  rows={4}
                  required
                  value={revisionFeedback}
                  onChange={(e) => setRevisionFeedback(e.target.value)}
                  placeholder="e.g. Please split into 2 delivery phases or adjust render angles..."
                  className="w-full p-2.5 rounded-md border border-[#E2E8E7] focus:outline-none focus:border-[#E9653B]"
                />
              </div>
            )}

            <div className="pt-3 border-t border-[#E2E8E7] flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => {
                  setSelectedQuote(null);
                  setActionType(null);
                }}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                type="submit"
              >
                {actionType === 'approve' ? 'Confirm & Launch Order' : 'Submit Adjustment'}
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};
