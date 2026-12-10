'use client';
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
          Order Successfully Received
        </div>
        <h1 className="font-['Josefin_Sans',sans-serif] text-3xl sm:text-4xl font-bold text-[#253331]">
          Thank You, {order.projectInfo.fullName}!
        </h1>
        <p className="text-sm text-stone-600 max-w-lg mx-auto">
          Your project order has been logged into the LS Media production system. Our architectural team is reviewing your files.
        </p>
      </div>

      {/* Official Order Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-200 gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
              Official Project Order Reference
            </span>
            <div className="font-mono text-2xl font-bold text-[#D96D47] tracking-wider">
              {order.referenceCode}
            </div>
            <div className="text-xs text-stone-500 mt-1">
              Project: <strong className="text-stone-800">{order.projectInfo.projectName}</strong> &bull; {order.projectInfo.propertyLocation}
            </div>
          </div>

          <div className="sm:text-right">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
              Total Order Value
            </span>
            <div className="font-['Josefin_Sans',sans-serif] text-3xl font-bold text-[#253331]">
              €{order.estimatedTotal.toFixed(2)}
            </div>
            <span className="text-[10.5px] text-stone-400 font-medium">
              Excl. IVA &bull; Invoice sent to {order.projectInfo.email}
            </span>
          </div>
        </div>

        {/* Next Steps Timeline */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#253331] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#D96D47]" />
            <span>Next Steps in Production</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-1.5">
              <div className="w-6 h-6 rounded-full bg-[#253331] text-white text-xs font-bold flex items-center justify-center">
                1
              </div>
              <h4 className="text-xs font-bold text-[#253331]">File &amp; CAD Review</h4>
              <p className="text-[11px] text-stone-500 leading-relaxed">
                An art director verifies your blueprints, dimensions, and reference moodboard within 2 hours.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-1.5">
              <div className="w-6 h-6 rounded-full bg-[#253331] text-white text-xs font-bold flex items-center justify-center">
                2
              </div>
              <h4 className="text-xs font-bold text-[#253331]">Formal Proforma Invoice</h4>
              <p className="text-[11px] text-stone-500 leading-relaxed">
                Invoice with bank transfer / SEPA / Stripe payment link issued to your billing address.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-1.5">
              <div className="w-6 h-6 rounded-full bg-[#253331] text-white text-xs font-bold flex items-center justify-center">
                3
              </div>
              <h4 className="text-xs font-bold text-[#253331]">Draft Previews Delivered</h4>
              <p className="text-[11px] text-stone-500 leading-relaxed">
                First draft visuals delivered for feedback according to your chosen delivery schedule.
              </p>
            </div>
          </div>
        </div>

        {/* Ordered Items Breakdown */}
        <div className="space-y-3 pt-4 border-t border-stone-100">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#253331]">
            Items Ordered ({order.items.length})
          </h4>

          <div className="divide-y divide-stone-100 text-xs">
            {order.items.map((item) => (
              <div key={item.id} className="py-2.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-stone-100 shrink-0">
                    <img loading="lazy" decoding="async"
                      src={item.thumbnail}
                      alt={item.productName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="font-bold text-stone-800">
                      {item.quantity} &times; {item.productName}
                    </span>
                    <span className="text-[11px] text-stone-500 block">
                      {item.specifications.interiorStyleName || item.specifications.roomType || 'Standard Specs'}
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
                <span>Urgent 36h Rush Surcharge (+20%)</span>
                <span>+€{order.urgentSurcharge.toFixed(2)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Delivery Details */}
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-1">
          <div className="font-semibold text-[#253331]">
            Delivery Schedule: {order.deliveryPreference === 'urgent_36h' ? 'Urgent 36h Priority' : order.deliveryPreference === 'preferred_date' ? `Target Date: ${order.preferredDate}` : 'Standard Turnaround (3–5 working days)'}
          </div>
          {order.urgentApprovedNotice && (
            <p className="text-amber-800 text-[11px]">{order.urgentApprovedNotice}</p>
          )}
          {order.projectInfo.cloudStorageLink && (
            <p className="text-stone-500 truncate text-[11px]">
              Files link: {order.projectInfo.cloudStorageLink}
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
          <span>Print / Save Receipt</span>
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={onNewOrder}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 text-xs font-bold transition-all cursor-pointer shadow-2xs"
          >
            <span>Configure Another Project</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#253331] hover:bg-[#1A2421] text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
          >
            <span>Return to Home</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
