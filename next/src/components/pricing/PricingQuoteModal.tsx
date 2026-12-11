'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Trf } from '../ui/Trf';
import { Tr } from '../ui/Tr';
import React, { useState, useEffect, useRef } from 'react';
import { X, Send, CheckCircle2, ArrowLeft, Building2, Mail, User, Phone, Layers, AlertCircle } from 'lucide-react';
import { useMockStore } from '../../data/mockStore';

export interface PricingQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName?: string;
  preselectedService?: string;
  initialNote?: string;
  initialNotes?: string;
  triggerElement?: HTMLElement | null;
}

interface QuoteDraft {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  notes: string;
}

const DRAFT_STORAGE_KEY = 'ls_pricing_quote_draft';

export const ALL_PRICING_SERVICES = [
  'General Quote / Full Portfolio',
  '3D Interior Render (€44.95 / image)',
  'AI Interior Visual (€9.95 / image)',
  '3D Interior Render — Custom Styling (€75 / image)',
  '360° Interior Render (€55 / panorama)',
  'Furnished 3D Floor Plan (€60 / floor plan)',
  '3D Exterior Render — Houses & Villas (€85 / image)',
  '3D Exterior Render — Apartment & Commercial Buildings (€95 / image)',
  'Garden & Terrace Render (€55 / image)',
  'Bird’s-eye Render (Quoted per project)',
  'AI Motion Clip (€10 / clip)',
  'Full Interior, Building & Landscape Visualisation (€800–€2,000)',
  'AI Promotional Video (From €150)',
  'Development & Neighbourhood Animation (From €3,000)',
  'Real Estate Photo Editing',
  '360° Photo Editing',
  'Property Video Editing',
  'Custom Video Editing',
  'Logo Animation',
  'Floor Plan Video',
  'Project package / Recurring Orders',
];

export const PricingQuoteModal: React.FC<PricingQuoteModalProps> = ({
  isOpen,
  onClose,
  serviceName,
  preselectedService,
  initialNote,
  initialNotes,
  triggerElement,
}) => {
  const { tr } = useLanguage();
  const effectiveServiceName = serviceName || preselectedService;
  const effectiveInitialNote = initialNote || initialNotes;
  const { addNewInquiry } = useMockStore();
  const [isSending, setIsSending] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});
  const [isEmailConfigured, setIsEmailConfigured] = useState<boolean | null>(null);
  const [submitWarning, setSubmitWarning] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/email/status')
        .then((r) => r.json())
        .then((d) => setIsEmailConfigured(Boolean(d.configured)))
        .catch(() => setIsEmailConfigured(false));
    }
  }, [isOpen]);

  const modalContainerRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  // Load draft or initialize with incoming props when opened
  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setErrors({});

      let loadedDraft: QuoteDraft | null = null;
      try {
        const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
        if (saved) {
          loadedDraft = JSON.parse(saved);
        }
      } catch {
        // Ignore JSON parsing errors
      }

      const initialFullName = loadedDraft?.fullName || '';
      const initialEmail = loadedDraft?.email || '';
      const initialCompany = loadedDraft?.company || '';
      const initialPhone = loadedDraft?.phone || '';

      // Determine initial service
      let targetService = effectiveServiceName || loadedDraft?.service || ALL_PRICING_SERVICES[0];
      // Match serviceName against ALL_PRICING_SERVICES if partial match
      if (effectiveServiceName) {
        const exactMatch = ALL_PRICING_SERVICES.find((s) =>
          s.toLowerCase().includes(effectiveServiceName.toLowerCase())
        );
        if (exactMatch) {
          targetService = exactMatch;
        } else {
          targetService = effectiveServiceName;
        }
      }

      // Initial notes
      let targetNotes = loadedDraft?.notes || '';
      if (!targetNotes) {
        if (effectiveInitialNote) {
          targetNotes = effectiveInitialNote;
        } else if (effectiveServiceName) {
          targetNotes = `Hello, I would like to request a tailored quote for ${effectiveServiceName}.`;
        } else {
          targetNotes = 'Hello, I would like to request a tailored quote for our upcoming property visual production.';
        }
      }

      setFullName(initialFullName);
      setEmail(initialEmail);
      setCompany(initialCompany);
      setPhone(initialPhone);
      setService(targetService);
      setNotes(targetNotes);

      // Auto-focus first input after animation
      const timer = setTimeout(() => {
        firstInputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen, serviceName, initialNote]);

  // Persist draft to localStorage on changes
  useEffect(() => {
    if (isOpen && !isSubmitted) {
      const draft: QuoteDraft = {
        fullName,
        email,
        company,
        phone,
        service,
        notes,
      };
      try {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
      } catch {
        // Quota or storage disabled
      }
    }
  }, [fullName, email, company, phone, service, notes, isOpen, isSubmitted]);

  // Handle ESC key and backdrop click
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCloseModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleCloseModal = () => {
    onClose();
    // Return focus to the trigger button that launched the modal
    if (triggerElement) {
      setTimeout(() => {
        triggerElement.focus();
      }, 50);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { fullName?: string; email?: string } = {};
    if (!fullName.trim()) {
      newErrors.fullName = 'Please enter your full name';
    }
    if (!email.trim() || !email.includes('@')) {
      newErrors.email = 'Please enter a valid work email';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (isEmailConfigured === false) {
      setSubmitWarning(
        'Email sending is currently unavailable. Your quote request has NOT been sent. Please contact us directly by email or WhatsApp.'
      );
      return;
    }

    // Send a real inquiry; only show "submitted" when the studio's mail was accepted.
    setSubmitWarning(null);
    setIsSending(true);
    const result = await addNewInquiry({
      customerName: fullName.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
      recipient: 'thomas',
      services: service ? [service] : [],
      desiredTimeline: 'Standard',
      message: `Quote request: ${service || 'Custom Pricing Request'}\n\n${notes.trim()}`,
    });
    setIsSending(false);
    if (!result.success) {
      setSubmitWarning(result.error || 'Your request was NOT sent. Please try again or contact us directly.');
      return;
    }

    // Clear saved draft on successful submission
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }

    setIsSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pricing-quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs transition-opacity duration-200"
      onClick={handleCloseModal}
    >
      <div
        ref={modalContainerRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-[92vh] flex flex-col bg-white rounded-[12px] shadow-2xl border border-[#E2E8E7] overflow-hidden text-left"
      >
        {/* Sticky Header with "Back to pricing" and Close "X" */}
        <div className="shrink-0 px-6 py-4 border-b border-[#E2E8E7] flex items-center justify-between bg-white">
          <button
            type="button"
            onClick={handleCloseModal}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#3E6665] hover:text-[#193332] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span><Tr>Back to pricing</Tr></span>
          </button>

          <button
            type="button"
            onClick={handleCloseModal}
            aria-label={tr("Close dialog")}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#4B6362] hover:text-[#193332] hover:bg-[#F4F7F7] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
          {isSubmitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#EBF2F1] text-[#3E6665] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 stroke-current" />
              </div>
              <h3 id="pricing-quote-modal-title" className="font-['Josefin_Sans',sans-serif] text-2xl font-bold text-[#193332]">
                <Tr>Quote Request Received</Tr>
              </h3>
              <p className="text-[14.5px] text-[#4B6362] max-w-md mx-auto leading-relaxed">
                <Trf
                  template="Thank you, {name}. We have received your request for {service}. Our production team will review your project requirements and get back to you within 2–4 hours."
                  vars={{ name: fullName, service }}
                  holeClassName={{ name: 'font-semibold text-[#193332]', service: 'font-semibold text-[#3E6665]' }}
                />
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-[8px] bg-[#3E6665] hover:bg-[#2F4D4B] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  <Tr>Back to pricing</Tr>
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Form Title & Context */}
              <div className="space-y-1.5 mb-6">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#3E6665]">
                  <Layers className="w-3.5 h-3.5" />
                  <span><Tr>LS MEDIA QUOTE REQUEST</Tr></span>
                </div>
                <h2 id="pricing-quote-modal-title" className="font-['Josefin_Sans',sans-serif] text-[24px] sm:text-[26px] font-bold text-[#193332] leading-tight">
                  <Tr>Request a Project Quote</Tr>
                </h2>
                <p className="text-[14px] text-[#4B6362] leading-relaxed">
                  <Tr>Fill in your details below. Your draft will be safely saved if you close and return.</Tr>
                </p>
              </div>

              {/* Form Fields */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {isEmailConfigured === false && (
                  <div className="p-3 rounded-[8px] bg-amber-50/90 border border-amber-200 text-[12.5px] text-amber-900 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[13px]"><Tr>Email service: not available</Tr></span>
                      <p className="text-[12px] text-amber-800 mt-0.5 leading-relaxed">
                        <Tr>Sending email is currently unavailable, so your quote request cannot be delivered yet. Please contact us directly by email or WhatsApp.</Tr>
                      </p>
                    </div>
                  </div>
                )}

                {/* Service Selection */}
                <div>
                  <label htmlFor="quote-service-select" className="block text-[13px] font-semibold text-[#193332] mb-1.5">
                    <Tr>Selected service / package</Tr>
                  </label>
                  <div className="relative">
                    <select
                      id="quote-service-select"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[14px] rounded-[8px] border border-[#CCDCDC] bg-white text-[#193332] focus:outline-none focus:border-[#3E6665] focus:ring-1 focus:ring-[#3E6665] transition-all cursor-pointer"
                    >
                      {ALL_PRICING_SERVICES.map((s) => (
                        <option key={s} value={s}>
                          <Tr>{s}</Tr>
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Name & Work Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-fullname" className="block text-[13px] font-semibold text-[#193332] mb-1.5">
                      <Tr>Full name</Tr> <span className="text-[#E9653B]">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8C9E9D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        ref={firstInputRef}
                        id="quote-fullname"
                        type="text"
                        placeholder={tr("e.g. Marc Jacobs")}
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        className={`w-full pl-9 pr-3.5 py-2.5 text-[14px] rounded-[8px] border ${
                          errors.fullName ? 'border-red-500 bg-red-50/20' : 'border-[#CCDCDC]'
                        } bg-white text-[#193332] focus:outline-none focus:border-[#3E6665] focus:ring-1 focus:ring-[#3E6665] transition-all`}
                      />
                    </div>
                    {errors.fullName && <p className="text-[12px] text-red-600 mt-1"><Tr>{errors.fullName}</Tr></p>}
                  </div>

                  <div>
                    <label htmlFor="quote-email" className="block text-[13px] font-semibold text-[#193332] mb-1.5">
                      <Tr>Work email</Tr> <span className="text-[#E9653B]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#8C9E9D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="quote-email"
                        type="email"
                        placeholder={tr("marc@agency.com")}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        className={`w-full pl-9 pr-3.5 py-2.5 text-[14px] rounded-[8px] border ${
                          errors.email ? 'border-red-500 bg-red-50/20' : 'border-[#CCDCDC]'
                        } bg-white text-[#193332] focus:outline-none focus:border-[#3E6665] focus:ring-1 focus:ring-[#3E6665] transition-all`}
                      />
                    </div>
                    {errors.email && <p className="text-[12px] text-red-600 mt-1"><Tr>{errors.email}</Tr></p>}
                  </div>
                </div>

                {/* Company & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-company" className="block text-[13px] font-semibold text-[#193332] mb-1.5">
                      <Tr>Company / Agency</Tr>
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-[#8C9E9D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="quote-company"
                        type="text"
                        placeholder={tr("e.g. Engel & Völkers")}
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full pl-9 pr-3.5 py-2.5 text-[14px] rounded-[8px] border border-[#CCDCDC] bg-white text-[#193332] focus:outline-none focus:border-[#3E6665] focus:ring-1 focus:ring-[#3E6665] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-phone" className="block text-[13px] font-semibold text-[#193332] mb-1.5">
                      <Tr>Phone number (optional)</Tr>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8C9E9D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="quote-phone"
                        type="tel"
                        placeholder={tr("+49 ...")}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-9 pr-3.5 py-2.5 text-[14px] rounded-[8px] border border-[#CCDCDC] bg-white text-[#193332] focus:outline-none focus:border-[#3E6665] focus:ring-1 focus:ring-[#3E6665] transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Project Details & Notes */}
                <div>
                  <label htmlFor="quote-notes" className="block text-[13px] font-semibold text-[#193332] mb-1.5">
                    <Tr>Project details &amp; requirements</Tr>
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={tr("Describe your property, number of images, deliverables, or timeline requirements...")}
                    className="w-full p-3.5 text-[14px] rounded-[8px] border border-[#CCDCDC] bg-white text-[#193332] focus:outline-none focus:border-[#3E6665] focus:ring-1 focus:ring-[#3E6665] transition-all resize-none leading-relaxed"
                  />
                  <p className="text-[12px] text-[#8C9E9D] mt-1">
                    <Tr>Your form draft is stored locally so you won’t lose progress if you close this window.</Tr>
                  </p>
                </div>

                {/* Submit Warning if Unconfigured */}
                {submitWarning && (
                  <div className="p-3.5 rounded-[8px] bg-red-50 border border-red-200 text-[12.5px] text-red-700">
                    <Tr>{submitWarning}</Tr>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="pt-3 flex items-center justify-between gap-3 border-t border-[#E2E8E7]">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2.5 rounded-[8px] text-[14px] font-medium text-[#4B6362] hover:text-[#193332] hover:bg-[#F4F7F7] transition-colors cursor-pointer"
                  >
                    <Tr>Back to pricing</Tr>
                  </button>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="disabled:opacity-60 inline-flex items-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#E9653B] hover:bg-[#D4542B] text-white text-[14px] font-semibold transition-colors shadow-none cursor-pointer"
                  >
                    <span><Tr>Request quote</Tr></span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
