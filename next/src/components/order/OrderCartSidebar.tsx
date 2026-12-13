'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import { Pl } from '../ui/Pl';
import React, { useState } from 'react';
import {
  ShoppingBag,
  Trash2,
  Copy,
  Edit3,
  Plus,
  Minus,
  Clock,
  Calendar,
  Zap,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Info,
  ChevronDown,
  X,
} from 'lucide-react';
import { useOrderCart } from '../../context/OrderCartContext';
import { DELIVERY_CONFIG } from '../../config/orderConfig';

interface OrderCartSidebarProps {
  onProceedToCheckout: () => void;
  isMobileDrawer?: boolean;
  onCloseMobileDrawer?: () => void;
}

export const OrderCartSidebar: React.FC<OrderCartSidebarProps> = ({
  onProceedToCheckout,
  isMobileDrawer = false,
  onCloseMobileDrawer,
}) => {
  const { tr } = useLanguage();
  const {
    items,
    updateItem,
    removeItem,
    duplicateItem,
    clearCart,
    deliveryPreference,
    setDeliveryPreference,
    preferredDate,
    setPreferredDate,
    preferredTime,
    setPreferredTime,
    totalItemCount,
    totalRenderCount,
    subtotal,
    urgentSurcharge,
    estimatedTotal,
    hasQuoteRequiredItems,
    isUrgentAutoApplicable,
    isUrgentSubjectToApproval,
    setEditingItemId,
  } = useOrderCart();

  const [isDeliveryExpanded, setIsDeliveryExpanded] = useState(true);

  // Tomorrow as minimum date for preferred date picker
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateString = tomorrow.toISOString().split('T')[0];

  return (
    <div className="flex flex-col flex-1 min-h-0 h-full font-sans">
      {/* Sidebar Header */}
      <div className="shrink-0 p-5 sm:p-6 border-b border-stone-200 bg-[#F8F7F4] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-[#253331] text-white flex items-center justify-center shadow-xs">
            <ShoppingBag className="w-4 h-4 text-[#D96D47]" />
          </div>
          <div>
            <h3 className="font-['Josefin_Sans',sans-serif] text-xl font-bold text-[#253331] leading-none">
              <Tr>My Project Order</Tr>
            </h3>
            <span className="text-[11px] text-stone-500 font-medium">
              <Pl n={totalItemCount} one="configured visual" many="configured visuals" /> &bull; <Pl n={items.length} one="service line" many="service lines" />
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-[11px] font-semibold text-stone-400 hover:text-rose-600 transition-colors cursor-pointer"
            >
              <Tr>Clear</Tr>
            </button>
          )}
          {isMobileDrawer && onCloseMobileDrawer && (
            <button
              type="button"
              onClick={onCloseMobileDrawer}
              className="p-1 rounded-lg hover:bg-stone-200 text-stone-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* One scroll region for items + delivery options, so the total and the Proceed button below always stay visible */}
      <div className="flex-1 min-h-0 overflow-y-auto">
      {/* Cart Items List */}
      <div className="p-4 sm:p-5 space-y-3.5 divide-y divide-stone-100">
        {items.length === 0 ? (
          <div className="py-12 px-4 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-6 h-6 stroke-1" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-[#253331]"><Tr>Your project cart is empty</Tr></h4>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                <Tr>Configure your 3D interior renders, exterior visuals, or floor plans on the left to build your project.</Tr>
              </p>
            </div>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="pt-3 first:pt-0 space-y-2">
              <div className="flex items-start justify-between gap-3">
                {/* Thumbnail */}
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-stone-100 shrink-0 border border-stone-200">
                  <img loading="lazy" decoding="async"
                    src={item.thumbnail}
                    alt={tr(item.productName as string)}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-[#253331] leading-tight truncate">
                    <Tr>{item.productName}</Tr>
                  </h4>
                  <div className="text-[11px] text-stone-500 mt-0.5 line-clamp-1">
                    {item.specifications.interiorStyleName && (
                      <span className="font-semibold text-stone-700">
                        <Tr>{item.specifications.interiorStyleName}</Tr> &bull;{' '}
                      </span>
                    )}
                    <Tr>{item.specifications.roomType || item.specifications.exteriorType || item.specifications.generalNotes || 'Standard specification'}</Tr>
                  </div>

                  <div className="text-[11px] text-[#D96D47] font-semibold mt-1">
                    {item.formattedPrice}
                  </div>
                </div>

                {/* Line Subtotal */}
                <div className="text-right shrink-0">
                  <div className="font-['Josefin_Sans',sans-serif] text-sm font-bold text-[#253331]">
                    {item.itemSubtotal !== null
                      ? `€${item.itemSubtotal.toFixed(2)}`
                      : 'Quoted'}
                  </div>
                </div>
              </div>

              {/* Quantity Stepper & Action Buttons */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5 bg-[#F8F7F4] border border-stone-200 rounded-lg px-2 py-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (item.quantity > 1) {
                        updateItem(item.id, { quantity: item.quantity - 1 });
                      } else {
                        removeItem(item.id);
                      }
                    }}
                    className="p-1 text-stone-500 hover:text-stone-800 cursor-pointer"
                    title={tr("Decrease quantity")}
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-6 text-center text-xs font-bold text-[#253331]">
                    <Tr>{item.quantity}</Tr>
                  </span>
                  <button
                    type="button"
                    onClick={() => updateItem(item.id, { quantity: item.quantity + 1 })}
                    className="p-1 text-stone-500 hover:text-stone-800 cursor-pointer"
                    title={tr("Increase quantity")}
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => duplicateItem(item.id)}
                    className="p-1.5 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                    title={tr("Duplicate item")}
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingItemId(item.id)}
                    className="p-1.5 rounded-md text-stone-400 hover:text-[#D96D47] hover:bg-stone-100 transition-colors cursor-pointer"
                    title={tr("Edit specification")}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="p-1.5 rounded-md text-stone-400 hover:text-rose-600 hover:bg-stone-100 transition-colors cursor-pointer"
                    title={tr("Remove item")}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Delivery Preferences Accordion (Prompt Section 6) */}
      {items.length > 0 && (
        <div className="border-t border-stone-200 bg-[#F8F7F4]/80 p-4 sm:p-5 space-y-3">
          <div
            className="flex items-center justify-between cursor-pointer select-none"
            onClick={() => setIsDeliveryExpanded(!isDeliveryExpanded)}
          >
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D96D47]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#253331]">
                <Tr>Delivery Preference</Tr>
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-stone-500 transition-transform duration-200 ${
                isDeliveryExpanded ? 'rotate-180' : ''
              }`}
            />
          </div>

          {isDeliveryExpanded && (
            <div className="space-y-2 pt-1 animate-in fade-in duration-150">
              {/* Option 1: Standard Delivery */}
              <label
                className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  deliveryPreference === 'standard'
                    ? 'border-[#D96D47] bg-white ring-1 ring-[#D96D47]/20 shadow-2xs'
                    : 'border-stone-200 bg-white/70 hover:bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="delivery_pref"
                  value="standard"
                  checked={deliveryPreference === 'standard'}
                  onChange={() => setDeliveryPreference('standard')}
                  className="mt-0.5 text-[#D96D47] focus:ring-[#D96D47]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#253331]">
                      <Tr>Standard Studio Delivery</Tr>
                    </span>
                    <span className="text-xs font-semibold text-emerald-700">
                      <Tr>Free (+€0)</Tr>
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    <Tr>Estimated 3–5 working days. Confirmed upon review of complete drawing files.</Tr>
                  </p>
                </div>
              </label>

              {/* Option 2: Preferred Delivery Date */}
              <label
                className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  deliveryPreference === 'preferred_date'
                    ? 'border-[#D96D47] bg-white ring-1 ring-[#D96D47]/20 shadow-2xs'
                    : 'border-stone-200 bg-white/70 hover:bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="delivery_pref"
                  value="preferred_date"
                  checked={deliveryPreference === 'preferred_date'}
                  onChange={() => setDeliveryPreference('preferred_date')}
                  className="mt-0.5 text-[#D96D47] focus:ring-[#D96D47]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#253331]">
                      <Tr>Preferred Date &amp; Time</Tr>
                    </span>
                    <span className="text-[11px] font-semibold text-stone-500">
                      <Tr>Target Schedule</Tr>
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    <Tr>Select your deadline. Our team verifies schedule alignment upon file review.</Tr>
                  </p>

                  {deliveryPreference === 'preferred_date' && (
                    <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-stone-100">
                      <div>
                        <span className="text-[10px] font-bold text-stone-500 uppercase block mb-0.5">
                          <Tr>Target Date</Tr>
                        </span>
                        <input
                          type="date"
                          min={minDateString}
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full text-xs p-1.5 rounded-lg border border-stone-300 bg-white"
                          required
                        />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-stone-500 uppercase block mb-0.5">
                          <Tr>Target Time</Tr>
                        </span>
                        <input
                          type="time"
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          className="w-full text-xs p-1.5 rounded-lg border border-stone-300 bg-white"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </label>

              {/* Option 3: Urgent Delivery — Within 36 Hours (Centralized Rules) */}
              <label
                className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  deliveryPreference === 'urgent_36h'
                    ? 'border-[#D96D47] bg-white ring-1 ring-[#D96D47]/20 shadow-2xs'
                    : 'border-stone-200 bg-white/70 hover:bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="delivery_pref"
                  value="urgent_36h"
                  checked={deliveryPreference === 'urgent_36h'}
                  onChange={() => setDeliveryPreference('urgent_36h')}
                  className="mt-0.5 text-[#D96D47] focus:ring-[#D96D47]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#253331] flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-[#D96D47] fill-[#D96D47]" />
                      <span><Tr>Urgent Delivery — Within 36 Hours</Tr></span>
                    </span>
                    {isUrgentAutoApplicable ? (
                      <span className="text-xs font-bold text-[#D96D47]">
                        <Tr>+20% Rush Fee</Tr>
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                        <Tr>On Approval</Tr>
                      </span>
                    )}
                  </div>

                  {/* 1–5 Render Images Rule */}
                  {isUrgentAutoApplicable && (
                    <div className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                      <Tr>Eligible:</Tr> <Pl n={totalRenderCount} one="render image" many="render images" /> <Tr>in cart. A +20% priority surcharge is applied directly to eligible items. Subject to complete CAD files and payment confirmation.</Tr>
                    </div>
                  )}

                  {/* 6+ Render Images Rule */}
                  {isUrgentSubjectToApproval && (
                    <div className="text-[11px] text-amber-800 bg-amber-50/70 p-2 rounded-lg mt-1.5 space-y-1.5 border border-amber-200/60">
                      <div className="font-semibold flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span><Tr>High-Volume Urgent Request (</Tr><Tr>{totalRenderCount}</Tr> <Tr>renders)</Tr></span>
                      </div>
                      <p className="text-[10.5px] leading-relaxed">
                        <Tr>For orders with 6 or more visuals, urgent 36h turnaround is</Tr>{' '}
                        <strong><Tr>subject to LS Media studio capacity approval</Tr></strong><Tr>. No automatic rush fee is charged now; our art directors will confirm feasibility and a custom rush quote.</Tr>
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 pt-1">
                        <input
                          type="date"
                          min={minDateString}
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          placeholder={tr("Required date")}
                          className="text-xs p-1 rounded border border-amber-300 bg-white"
                          required
                        />
                        <input
                          type="time"
                          value={preferredTime}
                          onChange={(e) => setPreferredTime(e.target.value)}
                          className="text-xs p-1 rounded border border-amber-300 bg-white"
                        />
                      </div>
                    </div>
                  )}

                  {totalRenderCount === 0 && (
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      <Tr>Urgent turnaround applies to 3D architectural render visuals.</Tr>
                    </p>
                  )}
                </div>
              </label>
            </div>
          )}
        </div>
      )}
      </div>

      {/* Subtotal & Checkout Action */}
      <div className="shrink-0 p-5 sm:p-6 border-t border-stone-200 bg-white space-y-3.5">
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-stone-600">
            <span><Tr>Services Subtotal (excl. IVA):</Tr></span>
            <span className="font-semibold text-[#253331]">
              €{subtotal.toFixed(2)}
            </span>
          </div>

          {urgentSurcharge > 0 && (
            <div className="flex items-center justify-between text-[#D96D47]">
              <span className="flex items-center gap-1 font-medium">
                <Zap className="w-3 h-3 fill-[#D96D47]" />
                <Tr>Urgent 36h Surcharge (+20%):</Tr>
              </span>
              <span className="font-bold">+€{urgentSurcharge.toFixed(2)}</span>
            </div>
          )}

          {hasQuoteRequiredItems && (
            <div className="flex items-center justify-between text-amber-700 text-[11px]">
              <span><Tr>Unquoted Items:</Tr></span>
              <span className="font-semibold"><Tr>Quoted upon review</Tr></span>
            </div>
          )}

          <div className="pt-2 border-t border-stone-200 flex items-baseline justify-between">
            <div>
              <span className="text-sm font-bold text-[#253331] uppercase tracking-wider block">
                <Tr>Estimated Total:</Tr>
              </span>
              <span className="text-[10px] text-stone-400 font-medium">
                <Tr>Excl. IVA &bull; EU Reverse Charge 0% for B2B</Tr>
              </span>
            </div>
            <div className="text-right">
              <span className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-bold text-[#253331]">
                €{estimatedTotal.toFixed(2)}
              </span>
              {hasQuoteRequiredItems && (
                <span className="text-[10px] text-stone-500 block font-medium">
                  <Tr>+ Custom quoted items</Tr>
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          disabled={items.length === 0}
          onClick={onProceedToCheckout}
          className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
            items.length > 0
              ? 'bg-[#D96D47] hover:bg-[#C25E3A] text-white hover:shadow-lg'
              : 'bg-stone-200 text-stone-400 cursor-not-allowed shadow-none'
          }`}
        >
          <span><Tr>Proceed to Project Details</Tr></span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <p className="text-[10.5px] text-center text-stone-400 leading-tight">
          <Tr>No instant charge &bull; Invoice sent after final brief review</Tr>
        </p>
      </div>
    </div>
  );
};
