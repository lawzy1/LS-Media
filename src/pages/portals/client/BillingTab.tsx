import React from 'react';
import { ClientInvoice } from '../../../types';
import { Button } from '../../../components/ui/Button';
import {
  CreditCard,
  Download,
  Lock,
  Info,
} from 'lucide-react';

interface BillingTabProps {
  invoices: ClientInvoice[];
  canViewBilling: boolean;
}

export const BillingTab: React.FC<BillingTabProps> = ({ invoices, canViewBilling }) => {
  if (!canViewBilling) {
    return (
      <div className="p-12 text-center bg-white rounded-xl border border-[#E2E8E7] max-w-lg mx-auto space-y-4 font-sans">
        <div className="w-12 h-12 rounded-full bg-[#F4F7F7] flex items-center justify-center mx-auto text-[#3E6665]">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-[#193332]">
          Restricted Financial Access
        </h2>
        <p className="text-xs text-[#3E6665] leading-relaxed">
          Your organization role does not include billing and invoice management permissions. Please contact your workspace <strong>Account Owner</strong> to adjust permissions.
        </p>
      </div>
    );
  }

  const totalPaid = invoices
    .filter((inv) => inv.status === 'paid')
    .reduce((acc, curr) => acc + curr.amountEUR, 0);

  const totalPending = invoices
    .filter((inv) => inv.status === 'pending')
    .reduce((acc, curr) => acc + curr.amountEUR, 0);

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#193332]">
          Invoices &amp; Billing History
        </h1>
        <p className="text-xs text-[#3E6665]">
          EU B2B Reverse Charge tax compliant invoices (0% intra-community VAT).
        </p>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#3E6665] block">
            Total Settled (2026 YTD)
          </span>
          <div className="text-2xl font-bold text-emerald-800">
            &euro;{totalPaid.toLocaleString()}
          </div>
          <p className="text-[11px] text-[#3E6665]">Reconciled via SEPA / Corporate Transfer</p>
        </div>

        <div className="p-5 rounded-xl bg-white border border-[#E2E8E7] shadow-xs space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#3E6665] block">
            Outstanding Invoices
          </span>
          <div className="text-2xl font-bold text-[#193332]">
            &euro;{totalPending.toLocaleString()}
          </div>
          <p className="text-[11px] text-[#3E6665]">Net 30 terms apply</p>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-xl border border-[#E2E8E7] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#3E6665]">
            <thead className="bg-[#F4F7F7] text-[#193332] font-semibold border-b border-[#E2E8E7] text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Invoice #</th>
                <th className="py-3.5 px-4">Order Code</th>
                <th className="py-3.5 px-4">Issue Date</th>
                <th className="py-3.5 px-4">Due Date</th>
                <th className="py-3.5 px-4">Amount (EUR)</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8E7]">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-stone-50/70 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-[#193332]">
                    {inv.invoiceCode}
                  </td>
                  <td className="py-3 px-4 font-mono text-[#3E6665]">
                    {inv.orderCode}
                  </td>
                  <td className="py-3 px-4 text-[#3E6665]">
                    {inv.issuedDate}
                  </td>
                  <td className="py-3 px-4 text-[#3E6665]">
                    {inv.dueDate}
                  </td>
                  <td className="py-3 px-4 font-bold text-[#193332]">
                    &euro;{inv.amountEUR.toLocaleString()}
                  </td>
                  <td className="py-3 px-4">
                    {inv.status === 'paid' ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        Paid
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        Pending
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => alert(`Downloading PDF for invoice ${inv.invoiceCode}...`)}
                      leftIcon={<Download className="w-3 h-3" />}
                    >
                      Download
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
