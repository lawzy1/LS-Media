'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import React from 'react';
import {
  CheckCircle,
  Download,
  Printer,
  ArrowRight,
  ShieldCheck,
  Clock,
  Mail,
  FileCheck,
  Building,
} from 'lucide-react';
import { PlacedOrder } from '../../context/OrderCartContext';

interface OrderConfirmationStepProps {
  order: PlacedOrder;
  onNewOrder: () => void;
  onGoHome: () => void;
}

export const OrderConfirmationStep: React.FC<OrderConfirmationStepProps> = ({
  order,
  onNewOrder,
  onGoHome,
}) => {
  const { tr } = useLanguage();
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 font-sans py-4 sm:py-8">
      {/* Success Badge & Reference Header */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle className="w-9 h-9 stroke-[2.25]" />
        </div>
        <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <Tr>Order Successfully Received</Tr>
        </div>
        <h1 className="font-['Josefin_Sans',sans-serif] text-3xl sm:text-4xl font-bold text-[#253331]">
          <Tr>Thank You,</Tr> <Tr>{order.projectInfo.fullName}</Tr>!
        </h1>
        <p className="text-sm text-stone-600 max-w-lg mx-auto">
          <Tr>Your project order has been logged into the LS Media production system. Our architectural team is reviewing your files.</Tr>
        </p>
      </div>

      {/* Official Order Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-200 gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
              <Tr>Official Project Order Reference</Tr>
            </span>
            <div className="font-mono text-2xl font-bold text-[#D96D47] tracking-wider">
              {order.referenceCode}
            </div>
            <div className="text-xs text-stone-500 mt-1">
              <Tr>Project:</Tr> <strong className="text-stone-800"><Tr>{order.projectInfo.projectName}</Tr></strong> &bull; <Tr>{order.projectInfo.propertyLocation}</Tr>
            </div>
          </div>

          <div className="sm:text-right">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
              <Tr>Total Order Value</Tr>
            </span>
            <div className="font-['Josefin_Sans',sans-serif] text-3xl font-bold text-[#253331]">
              €{order.estimatedTotal.toFixed(2)}
            </div>
            <span className="text-[10.5px] text-stone-400 font-medium">
              <Tr>Excl. IVA &bull; Invoice sent to</Tr> <Tr>{order.projectInfo.email}</Tr>
            </span>
          </div>
        </div>

        {/* Next Steps Timeline */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#253331] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#D96D47]" />
            <span><Tr>Next Steps in Production</Tr></span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-1.5">
              <div className="w-6 h-6 rounded-full bg-[#253331] text-white text-xs font-bold flex items-center justify-center">
                1
              </div>
              <h4 className="text-xs font-bold text-[#253331]"><Tr>File &amp; CAD Review</Tr></h4>
              <p className="text-[11px] text-stone-500 leading-relaxed">
                <Tr>An art director verifies your blueprints, dimensions, and reference moodboard within 2 hours.</Tr>
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-1.5">
              <div className="w-6 h-6 rounded-full bg-[#253331] text-white text-xs font-bold flex items-center justify-center">
                2
              </div>
              <h4 className="text-xs font-bold text-[#253331]"><Tr>Formal Proforma Invoice</Tr></h4>
              <p className="text-[11px] text-stone-500 leading-relaxed">
                <Tr>Invoice with bank transfer / SEPA / Stripe payment link issued to your billing address.</Tr>
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-1.5">
              <div className="w-6 h-6 rounded-full bg-[#253331] text-white text-xs font-bold flex items-center justify-center">
                3
              </div>
              <h4 className="text-xs font-bold text-[#253331]"><Tr>Draft Previews Delivered</Tr></h4>
              <p className="text-[11px] text-stone-500 leading-relaxed">
                <Tr>First draft visuals delivered for feedback according to your chosen delivery schedule.</Tr>
              </p>
            </div>
          </div>
        </div>

        {/* Ordered Items Breakdown */}
        <div className="space-y-3 pt-4 border-t border-stone-100">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#253331]">
            <Tr>Items Ordered (</Tr>{order.items.length})
          </h4>

          <div className="divide-y divide-stone-100 text-xs">
            {order.items.map((item) => (
              <div key={item.id} className="py-2.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-stone-100 shrink-0">
                    <img loading="lazy" decoding="async"
                      src={item.thumbnail}
                      alt={tr(item.productName as string)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="font-bold text-stone-800">
                      <Tr>{item.quantity}</Tr> &times; <Tr>{item.productName}</Tr>
                    </span>
                    <span className="text-[11px] text-stone-500 block">
                      <Tr>{item.specifications.interiorStyleName || item.specifications.roomType || 'Standard Specs'}</Tr>
                    </span>
                  </div>
                </div>

                <span className="font-semibold text-stone-900 shrink-0">
                  {item.itemSubtotal !== null ? `€${item.itemSubtotal.toFixed(2)}` : 'Quoted'}
                </span>
              </div>
            ))}

            {order.urgentSurcharge > 0 && (
              <div className="py-2.5 flex items-center justify-between text-[#D96D47] font-bold">
                <span><Tr>Urgent 36h Rush Surcharge (+20%)</Tr></span>
                <span>+€{order.urgentSurcharge.toFixed(2)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Delivery Details */}
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-1">
          <div className="font-semibold text-[#253331]">
            <Tr>Delivery Schedule:</Tr> {order.deliveryPreference === 'urgent_36h' ? 'Urgent 36h Priority' : order.deliveryPreference === 'preferred_date' ? `Target Date: ${order.preferredDate}` : 'Standard Turnaround (3–5 working days)'}
          </div>
          {order.urgentApprovedNotice && (
            <p className="text-amber-800 text-[11px]"><Tr>{order.urgentApprovedNotice}</Tr></p>
          )}
          {order.projectInfo.cloudStorageLink && (
            <p className="text-stone-500 truncate text-[11px]">
              <Tr>Files link:</Tr> <Tr>{order.projectInfo.cloudStorageLink}</Tr>
            </p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={handlePrint}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-xs font-bold transition-all cursor-pointer shadow-2xs"
        >
          <Printer className="w-4 h-4" />
          <span><Tr>Print / Save Receipt</Tr></span>
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={onNewOrder}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-xs font-bold transition-all cursor-pointer shadow-2xs"
          >
            <span><Tr>Configure Another Project</Tr></span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#253331] hover:bg-[#1A2421] text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
          >
            <span><Tr>Return to Home</Tr></span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
