'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import React, { useState } from 'react';
import {
  User,
  Building,
  Mail,
  Phone,
  MapPin,
  FileText,
  Link as LinkIcon,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Receipt,
  CheckCircle2,
} from 'lucide-react';
import { useOrderCart } from '../../context/OrderCartContext';

interface OrderCheckoutStepProps {
  onBackToConfigurator: () => void;
  onOrderCompleted: () => void;
}

export const OrderCheckoutStep: React.FC<OrderCheckoutStepProps> = ({
  onBackToConfigurator,
  onOrderCompleted,
}) => {
  const { tr } = useLanguage();
  const {
    items,
    subtotal,
    urgentSurcharge,
    estimatedTotal,
    hasQuoteRequiredItems,
    deliveryPreference,
    preferredDate,
    preferredTime,
    projectInfo,
    updateProjectInfo,
    submitOrder,
  } = useOrderCart();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!projectInfo.fullName.trim() || !projectInfo.email.trim() || !projectInfo.projectName.trim()) {
      setErrorMessage('Please fill in your name, email and project name.');
      return;
    }

    try {
      setIsSubmitting(true);
      await submitOrder();
      onOrderCompleted();
    } catch (err: any) {
      console.error('Order submission error:', err);
      setErrorMessage(
        err?.message === 'EMAIL_NOT_CONFIGURED'
          ? 'Ordering is temporarily unavailable. Your order was NOT sent; please contact us by email.'
          : err?.message === 'INVALID_INPUT'
            ? 'Some details are missing or invalid. Please check your name, email and cart.'
            : 'Failed to submit order. Your order was NOT sent. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 font-sans max-w-4xl mx-auto">
      {/* Step Header */}
      <div className="flex items-center justify-between pb-4 border-b border-stone-200">
        <div>
          <button
            type="button"
            onClick={onBackToConfigurator}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-[#253331] transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span><Tr>Back to Visual Configurator</Tr></span>
          </button>
          <h2 className="font-['Josefin_Sans',sans-serif] text-2xl sm:text-3xl font-semibold text-[#253331]">
            <Tr>Project &amp; Billing Information</Tr>
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
            <Tr>Provide your project location, reference files, and billing details for formal invoice issuance.</Tr>
          </p>
        </div>

        <div className="text-right hidden sm:block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
            <Tr>Step 2 of 2</Tr>
          </span>
          <span className="font-['Josefin_Sans',sans-serif] text-xl font-bold text-[#D96D47]">
            €{estimatedTotal.toFixed(2)}
          </span>
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
          <Tr>{errorMessage}</Tr>
        </div>
      )}

      {/* 1. Contact Information */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
          <User className="w-4 h-4 text-[#D96D47]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#253331]">
            <Tr>1. Contact Details</Tr>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Full Name *</Tr>
            </label>
            <input
              type="text"
              required
              placeholder={tr("e.g. Marc Van Dijk")}
              value={projectInfo.fullName}
              onChange={(e) => updateProjectInfo({ fullName: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Company Name (Optional)</Tr>
            </label>
            <input
              type="text"
              placeholder={tr("e.g. Van Dijk Architecture B.V.")}
              value={projectInfo.companyName}
              onChange={(e) => updateProjectInfo({ companyName: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Email Address *</Tr>
            </label>
            <input
              type="email"
              required
              placeholder={tr("e.g. m.vandijk@vandijk-arch.nl")}
              value={projectInfo.email}
              onChange={(e) => updateProjectInfo({ email: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Phone Number (Optional)</Tr>
            </label>
            <input
              type="tel"
              placeholder={tr("e.g. +31 20 123 4567")}
              value={projectInfo.phone}
              onChange={(e) => updateProjectInfo({ phone: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
          </div>
        </div>
      </div>

      {/* 2. Project Details */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
          <Building className="w-4 h-4 text-[#D96D47]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#253331]">
            <Tr>2. Project Information &amp; Site Location</Tr>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Project Name *</Tr>
            </label>
            <input
              type="text"
              required
              placeholder={tr("e.g. Keizersgracht Canal Penthouse / Villa Mar")}
              value={projectInfo.projectName}
              onChange={(e) => updateProjectInfo({ projectName: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Property Location / Address *</Tr>
            </label>
            <input
              type="text"
              required
              placeholder={tr("e.g. Amsterdam, Netherlands or Altea, Spain")}
              value={projectInfo.propertyLocation}
              onChange={(e) => updateProjectInfo({ propertyLocation: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Brief Project Description</Tr>
            </label>
            <textarea
              rows={2}
              placeholder={tr("Summarize the project goals (e.g. luxury residential presale marketing, planning permit approval, interior design client signoff)...")}
              value={projectInfo.projectDescription}
              onChange={(e) => updateProjectInfo({ projectDescription: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47] resize-none"
            />
          </div>
        </div>
      </div>

      {/* 3. Reference Files & Cloud Share Link */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
          <LinkIcon className="w-4 h-4 text-[#D96D47]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#253331]">
            <Tr>3. Reference Files &amp; CAD Package (Google Drive, Dropbox, WeTransfer)</Tr>
          </h3>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Cloud Storage Share Link</Tr>
            </label>
            <input
              type="url"
              placeholder={tr("https://drive.google.com/... or https://we.tl/... or Dropbox link")}
              value={projectInfo.cloudStorageLink}
              onChange={(e) => updateProjectInfo({ cloudStorageLink: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
            <p className="text-[11px] text-stone-500 mt-1">
              <Tr>Include CAD drawings (.dwg, .dxf), BIM models (.rvt, .ifc), 2D floor plans, elevation sheets, or furniture reference mood boards.</Tr>
            </p>
          </div>

          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Additional Instructions / Deliverable Format Notes</Tr>
            </label>
            <textarea
              rows={2}
              placeholder={tr("Any specific delivery requirements, layer exports, target aspect ratios (16:9, 4:5 social, 9:16 reels)...")}
              value={projectInfo.additionalNotes}
              onChange={(e) => updateProjectInfo({ additionalNotes: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47] resize-none"
            />
          </div>
        </div>
      </div>

      {/* 4. Billing & Tax Information */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-stone-100">
          <Receipt className="w-4 h-4 text-[#D96D47]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#253331]">
            <Tr>4. Billing Address &amp; VAT / NIF Number</Tr>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>Billing Address *</Tr>
            </label>
            <input
              type="text"
              required
              placeholder={tr("Street, City, Postal Code, Country")}
              value={projectInfo.billingAddress}
              onChange={(e) => updateProjectInfo({ billingAddress: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
          </div>

          <div>
            <label className="text-[11px] font-bold text-stone-700 uppercase block mb-1">
              <Tr>VAT / NIF / CIF Number (For B2B Invoicing)</Tr>
            </label>
            <input
              type="text"
              placeholder={tr("e.g. NL823456789B01 or ESB12345678")}
              value={projectInfo.vatNumber}
              onChange={(e) => updateProjectInfo({ vatNumber: e.target.value })}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#D96D47]"
            />
            <p className="text-[10.5px] text-stone-500 mt-1">
              <Tr>Valid EU VAT numbers qualify for 0% intra-community reverse-charge.</Tr>
            </p>
          </div>
        </div>
      </div>

      {/* Order Summary Confirmation Card */}
      <div className="p-5 sm:p-6 rounded-2xl bg-[#F8F7F4] border border-[#EBE7DF] space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#253331]">
          <Tr>Final Order Overview</Tr>
        </h4>

        <div className="divide-y divide-stone-200 text-xs">
          {items.map((item) => (
            <div key={item.id} className="py-2 flex items-center justify-between">
              <span className="text-stone-700">
                <Tr>{item.quantity}</Tr> &times; <Tr>{item.productName}</Tr>
              </span>
              <span className="font-semibold text-[#253331]">
                {item.itemSubtotal !== null ? `€${item.itemSubtotal.toFixed(2)}` : 'Quoted'}
              </span>
            </div>
          ))}

          {urgentSurcharge > 0 && (
            <div className="py-2 flex items-center justify-between text-[#D96D47] font-semibold">
              <span><Tr>Urgent 36h Rush Surcharge (+20%)</Tr></span>
              <span>+€{urgentSurcharge.toFixed(2)}</span>
            </div>
          )}

          <div className="pt-2 flex items-baseline justify-between font-bold text-sm">
            <span className="text-[#253331]"><Tr>Estimated Total (excl. IVA):</Tr></span>
            <span className="font-['Josefin_Sans',sans-serif] text-2xl text-[#253331]">
              €{estimatedTotal.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="pt-2 text-[11px] text-stone-500 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            <Tr>Delivery:</Tr> {deliveryPreference === 'urgent_36h' ? 'Urgent 36 Hours' : deliveryPreference === 'preferred_date' ? `Target ${preferredDate || 'Selected Date'}` : 'Standard (3–5 days)'} <Tr>&bull; Payment via Proforma Invoice / SEPA / Stripe after file check.</Tr>
          </span>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={onBackToConfigurator}
          className="text-xs font-bold text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
        >
          <Tr>&larr; Modify Services in Cart</Tr>
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#D96D47] hover:bg-[#C25E3A] text-white font-bold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer disabled:opacity-50"
        >
          {isSubmitting ? (
            <span><Tr>Sending Project Order...</Tr></span>
          ) : (
            <>
              <span><Tr>Submit Project Order</Tr></span>
              <span className="font-['Josefin_Sans',sans-serif] text-base pl-1 border-l border-white/20">
                €{estimatedTotal.toFixed(2)}
              </span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
