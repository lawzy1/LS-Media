'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Trf } from '../../components/ui/Trf';
import { Tr } from '../../components/ui/Tr';
import React, { useState, useEffect } from 'react';
import { useMockStore } from '../../data/mockStore';
import { PageHeader } from '../../components/layout/PageHeader';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { tr } = useLanguage();
  const { addNewInquiry, setCurrentRoute, contactPrefill, setContactPrefill } = useMockStore();

  const [formData, setFormData] = useState({
    recipient: 'thomas' as 'thomas' | 'lin',
    fullName: '',
    company: '',
    email: '',
    phone: '',
    selectedServices: ['Photo & Video Editing'] as string[],
    desiredTimeline: '24h turnaround (photos) / 2–3 days (3D)',
    fileLink: '',
    projectNotes: '',
    website: '', // honeypot, hidden from people
  });

  const [serviceError, setServiceError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedInquiryCode, setSubmittedInquiryCode] = useState<string>('');
  const [notificationStatus, setNotificationStatus] = useState<boolean>(true);
  const [isEmailConfigured, setIsEmailConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    fetch('/api/email/status')
      .then((res) => res.json())
      .then((data) => {
        setIsEmailConfigured(Boolean(data.configured));
      })
      .catch(() => {
        setIsEmailConfigured(false);
      });
  }, []);

  useEffect(() => {
    if (contactPrefill) {
      setFormData((prev) => ({
        ...prev,
        recipient: contactPrefill.recipient === 'lin' ? 'lin' : 'thomas',
        projectNotes: contactPrefill.initialMessage || prev.projectNotes,
      }));
    }
  }, [contactPrefill]);

  const contactOptions = [
    {
      id: 'thomas' as const,
      name: 'Thomas',
      title: 'Co-Founder & Business Director',
      role: 'Sales & Project Inquiries',
    },
    {
      id: 'lin' as const,
      name: 'Lin',
      title: 'Co-Founder & Head of Creative team',
      role: 'Custom Projects & Design Consultation',
    },
  ];

  const availableServices = [
    'Photo & Video Editing',
    '3D Renderings',
    'Architectural Animation',
  ];

  const timelineOptions = [
    { id: '24h', label: '24h turnaround (urgent photo listing)' },
    { id: '2-3d', label: '2–3 working days (3D renderings)' },
    { id: '48h', label: '48 hours standard photo/floorplans' },
    { id: 'flexible', label: 'Flexible / scheduled walkthrough' },
  ];

  const toggleService = (srv: string) => {
    setFormData((prev) => {
      const exists = prev.selectedServices.includes(srv);
      const updated = exists
        ? prev.selectedServices.filter((s) => s !== srv)
        : [...prev.selectedServices, srv];
      if (updated.length > 0) {
        setServiceError(false);
      }
      return { ...prev, selectedServices: updated };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.fullName) return;

    if (formData.selectedServices.length === 0) {
      setServiceError(true);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await addNewInquiry({
        customerName: formData.fullName.trim(),
        company: formData.company.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        recipient: formData.recipient,
        services: formData.selectedServices,
        desiredTimeline: formData.desiredTimeline,
        message: formData.projectNotes.trim(),
        fileLink: formData.fileLink.trim(),
        website: formData.website,
      });

      if (!result.emailConfigured || !result.success) {
        setSubmitError(
          result.error ||
            'Not sent: email sending is currently unavailable. Your form has NOT been delivered. Please contact Thomas or Lin directly using the details next to the form.'
        );
        return;
      }

      if (result.inquiry) {
        setSubmittedInquiryCode(result.inquiry.inquiryCode);
      }
      setNotificationStatus(Boolean(result.notificationSent));
      setSubmitted(true);
      setContactPrefill(null);
    } catch (err: unknown) {
      console.error('[Contact Submit Error]:', err);
      setSubmitError(
        'Unable to process inquiry at this moment. Please check your connection and retry.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedPerson =
    contactOptions.find((c) => c.id === formData.recipient) || contactOptions[0];

  return (
    <div className="bg-[#FAF8F4] text-[#253331] min-h-screen">
      {/* 1. Shared PageHeader with approved Title & Subtitle */}
      <PageHeader
        title={tr("Let's Talk About Your Project.")}
        subtitle="Have a question, an idea or a project in mind? Get in touch and let's see how we can help."
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Form */}
          <div className="lg:col-span-7 bg-white rounded-[10px] border border-[#E4DED5] p-6 sm:p-10 shadow-2xs">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#3E6665]/10 text-[#3E6665] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-['Josefin_Sans',sans-serif] text-[26px] font-semibold text-[#253331]">
                  <Tr>Inquiry registered successfully</Tr>
                </h2>
                <p className="text-[15px] text-[#5E6461] max-w-md mx-auto leading-[1.6]">
                  <Trf
                    template={
                      submittedInquiryCode
                        ? 'Thank you, {name}. Your project inquiry {code} has been saved to our inbox and routed to {person}.'
                        : 'Thank you, {name}. Your project inquiry has been saved to our inbox and routed to {person}.'
                    }
                    vars={{
                      name: formData.fullName,
                      code: submittedInquiryCode,
                      person: (
                        <>
                          <Tr>{selectedPerson.name}</Tr> (<Tr>{selectedPerson.title}</Tr>)
                        </>
                      ),
                    }}
                    holeClassName={{
                      name: 'font-semibold text-[#253331]',
                      code: 'font-mono text-xs px-2 py-0.5 bg-[#FAF8F4] border border-[#E4DED5] rounded text-[#253331]',
                      person: 'font-semibold text-[#253331]',
                    }}
                  />
                </p>

                <div className="p-4 rounded-[8px] bg-[#FAF8F4] border border-[#E4DED5] max-w-md mx-auto text-[13px] text-[#5E6461] space-y-1.5 text-left">
                  <div className="flex justify-between border-b border-[#E4DED5]/60 pb-1.5">
                    <span className="font-medium text-[#253331]"><Tr>Selected Services:</Tr></span>
                    <span className="text-[#3E6665] font-semibold text-right">{formData.selectedServices.join(', ')}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E4DED5]/60 py-1.5">
                    <span className="font-medium text-[#253331]"><Tr>Assigned Contact:</Tr></span>
                    <span className="text-right"><Tr>{selectedPerson.name}</Tr> &bull; <Tr>{selectedPerson.title}</Tr></span>
                  </div>
                  {formData.fileLink && (
                    <div className="flex justify-between border-b border-[#E4DED5]/60 py-1.5">
                      <span className="font-medium text-[#253331]"><Tr>Cloud Asset Link:</Tr></span>
                      <a
                        href={formData.fileLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#E9653B] hover:underline truncate max-w-[200px]"
                      >
                        <Tr>{formData.fileLink}</Tr>
                      </a>
                    </div>
                  )}
                  <div className="flex justify-between pt-1">
                    <span className="font-medium text-[#253331]"><Tr>Turnaround:</Tr></span>
                    <span><Tr>{formData.desiredTimeline}</Tr></span>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentRoute('/')}
                    className="px-6 py-2.5 rounded-[8px] bg-[#E9653B] hover:bg-[#D4542B] text-white text-[14px] font-semibold transition-colors cursor-pointer shadow-xs"
                  >
                    <Tr>Return to home</Tr>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        website: '',
                        recipient: 'thomas',
                        fullName: '',
                        company: '',
                        email: '',
                        phone: '',
                        selectedServices: ['Photo & Video Editing'],
                        desiredTimeline: '24h turnaround (photos) / 2–3 days (3D)',
                        fileLink: '',
                        projectNotes: '',
                      });
                      setServiceError(false);
                    }}
                    className="px-6 py-2.5 rounded-[8px] bg-white border border-[#E4DED5] hover:bg-[#F2EDE5] text-[#253331] text-[14px] font-semibold transition-colors cursor-pointer"
                  >
                    <Tr>Submit another inquiry</Tr>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
                {/* Email Service Optional / Unconfigured Banner */}
                {isEmailConfigured === false && (
                  <div className="p-3.5 rounded-[8px] bg-amber-50/90 border border-amber-200/80 text-[13px] text-amber-900 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[13px]"><Tr>Email service: not available</Tr></p>
                      <p className="text-amber-800 text-[12px] mt-0.5 leading-relaxed">
                        <Tr>Sending email is currently unavailable, so this form cannot deliver your inquiry yet. Please contact us directly by email or WhatsApp using the details next to the form.</Tr>
                      </p>
                    </div>
                  </div>
                )}

                {/* Recipient / Point of Contact */}
                <div>
                  <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-1.5">
                    <Tr>Contact person / recipient</Tr>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {contactOptions.map((person) => {
                      const isSelected = formData.recipient === person.id;
                      return (
                        <button
                          key={person.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, recipient: person.id })}
                          className={`p-3.5 rounded-[8px] border text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#F2EDE5] border-[#3E6665] ring-1 ring-[#3E6665]'
                              : 'bg-white border-[#E4DED5] hover:bg-[#FAF8F4]'
                          }`}
                        >
                          <span className={`text-[14px] font-semibold block ${isSelected ? 'text-[#3E6665]' : 'text-[#253331]'}`}>
                            <Tr>{person.name}</Tr>
                          </span>
                          <span className="text-[12px] font-medium text-[#253331] block mt-0.5">
                            <Tr>{person.title}</Tr>
                          </span>
                          <span className="text-[11px] text-[#5E6461] block mt-1">
                            <Tr>{person.role}</Tr>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 1. Full name & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-1.5">
                      <Tr>Full name *</Tr>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={tr("Jane Doe")}
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E4DED5] focus:outline-none focus:border-[#3E6665] text-[14px] text-[#253331] bg-[#FAF8F4]"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-1.5">
                      <Tr>Company / Studio</Tr>
                    </label>
                    <input
                      type="text"
                      placeholder={tr("Architects / Agency B.V.")}
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E4DED5] focus:outline-none focus:border-[#3E6665] text-[14px] text-[#253331] bg-[#FAF8F4]"
                    />
                  </div>
                </div>

                {/* 2. Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-1.5">
                      <Tr>Work email *</Tr>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={tr("jane@studio.com")}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E4DED5] focus:outline-none focus:border-[#3E6665] text-[14px] text-[#253331] bg-[#FAF8F4]"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-1.5">
                      <Tr>Phone / WhatsApp</Tr>
                    </label>
                    <input
                      type="tel"
                      placeholder={tr("+31 6 12345678")}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E4DED5] focus:outline-none focus:border-[#3E6665] text-[14px] text-[#253331] bg-[#FAF8F4]"
                    />
                  </div>
                </div>

                {/* 3. Services Required */}
                <div>
                  <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-2">
                    <Tr>Services required (select all that apply) *</Tr>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {availableServices.map((srv) => {
                      const isChecked = formData.selectedServices.includes(srv);
                      return (
                        <label
                          key={srv}
                          onClick={() => toggleService(srv)}
                          className={`flex items-center gap-2.5 p-2.5 rounded-[6px] border text-[13px] font-medium cursor-pointer transition-colors select-none ${
                            isChecked
                              ? 'bg-[#E9653B]/10 border-[#E9653B] text-[#B94725]'
                              : 'bg-white border-[#E4DED5] text-[#253331] hover:bg-[#FAF8F4]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            className="rounded text-[#E9653B] focus:ring-transparent"
                          />
                          <span><Tr>{srv}</Tr></span>
                        </label>
                      );
                    })}
                  </div>
                  {serviceError && (
                    <p className="text-[12px] text-[#E9653B] font-medium mt-1.5">
                      <Tr>Please select at least one service to proceed.</Tr>
                    </p>
                  )}
                </div>

                {/* 4. Desired Turnaround / Timeline */}
                <div>
                  <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-2">
                    <Tr>Desired turnaround timeline</Tr>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {timelineOptions.map((opt) => {
                      const isSelected = formData.desiredTimeline === opt.label;
                      return (
                        <label
                          key={opt.id}
                          onClick={() => setFormData({ ...formData, desiredTimeline: opt.label })}
                          className={`flex items-center gap-2 p-2.5 rounded-[6px] border text-[13px] font-medium cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-[#3E6665] text-white border-[#3E6665]'
                              : 'bg-white border-[#E4DED5] text-[#253331] hover:bg-[#FAF8F4]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="timeline"
                            checked={isSelected}
                            onChange={() => {}}
                            className="sr-only"
                          />
                          <span><Tr>{opt.label}</Tr></span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Cloud Link for Project Assets */}
                <div>
                  <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-1.5">
                    <Tr>Cloud link for project assets (Google Drive, Dropbox, WeTransfer)</Tr>
                  </label>
                  <input
                    type="url"
                    placeholder={tr("Paste your Google Drive, Dropbox or WeTransfer link")}
                    value={formData.fileLink}
                    onChange={(e) => setFormData({ ...formData, fileLink: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E4DED5] focus:outline-none focus:border-[#3E6665] text-[14px] text-[#253331] bg-[#FAF8F4]"
                  />
                  <span className="text-[11.5px] text-[#5E6461] mt-1 block">
                    <Tr>Please make sure we can access and download your files using the link provided.</Tr>
                  </span>
                </div>

                {/* Project Notes */}
                <div>
                  <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-1.5">
                    <Tr>Project notes &amp; specific requirements</Tr>
                  </label>
                  <textarea
                    rows={4}
                    placeholder={tr("Describe specific camera angles, daylight conditions, staging preferences, or material references...")}
                    value={formData.projectNotes}
                    onChange={(e) => setFormData({ ...formData, projectNotes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#E4DED5] focus:outline-none focus:border-[#3E6665] text-[14px] text-[#253331] bg-[#FAF8F4]"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2 space-y-3">
                  {submitError && (
                    <div className="p-3.5 bg-red-50 border border-red-200 rounded-[8px] text-[13px] text-red-700">
                      <Tr>{submitError}</Tr>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#E9653B] hover:bg-[#D4542B] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[14.5px] font-semibold rounded-[8px] transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span><Tr>Saving inquiry...</Tr></span>
                      </>
                    ) : (
                      <span><Tr>Submit project request</Tr></span>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[12px] text-[#5E6461] text-center">
                    <Clock className="w-3.5 h-3.5 text-[#3E6665] shrink-0" />
                    <span><Tr>Average response time: within 2 hours during European business hours (CET).</Tr></span>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Right Direct Contact Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[10px] border border-[#E4DED5] p-6 sm:p-8 space-y-6 shadow-2xs">
              <h2 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[24px] font-semibold text-[#253331]">
                <Tr>Direct contact channels</Tr>
              </h2>

              <div className="space-y-4 text-[14px] text-[#5E6461]">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-[6px] bg-[#FAF8F4] border border-[#E4DED5] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#3E6665]" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#253331] block"><Tr>Email</Tr></span>
                    <a
                      href="mailto:thomas@ls-media.es"
                      className="text-[#253331] hover:text-[#E9653B] transition-colors"
                    >
                      <Tr>thomas@ls-media.es</Tr>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-[6px] bg-[#FAF8F4] border border-[#E4DED5] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#3E6665]" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#253331] block"><Tr>Hotline &amp; WhatsApp</Tr></span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
                      <a
                        href="tel:+34610323713"
                        className="text-[#253331] hover:text-[#E9653B] font-medium transition-colors"
                      >
                        +34 610 323 713
                      </a>
                      <span className="text-[#E4DED5]">&bull;</span>
                      <a
                        href="https://wa.me/34610323713"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#3E6665] hover:text-[#E9653B] font-medium transition-colors underline decoration-[#3E6665]/40 hover:decoration-[#E9653B]"
                      >
                        <Tr>WhatsApp</Tr>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-[6px] bg-[#FAF8F4] border border-[#E4DED5] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#3E6665]" />
                  </div>
                  <div className="space-y-2.5">
                    <div>
                      <span className="font-semibold text-[#253331] block"><Tr>Studio</Tr></span>
                      <span className="text-[#253331] block leading-relaxed">
                        <Tr>Carrer Serra del Cid, 34, 03690 Sant Vicent del Raspeig, Alicante, Spain</Tr>
                      </span>
                    </div>
                    <div className="pt-2 border-t border-[#E4DED5]/60">
                      <span className="font-semibold text-[#253331] block"><Tr>Production hub</Tr></span>
                      <span className="text-[#5E6461] block leading-relaxed">
                        <Tr>TL Concepts &mdash; 43 Duong Cong Khi, Hoc Mon District, Ho Chi Minh City, Vietnam</Tr>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E4DED5] space-y-2">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-[#253331] block">
                  <Tr>Included with every 3D rendering and animation video order:</Tr>
                </span>
                <ul className="space-y-1.5 text-[13px] text-[#5E6461]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0" />
                    <span><Tr>2 structured revision rounds included</Tr></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0" />
                    <span><Tr>EU B2B reverse charge invoices (0% VAT)</Tr></span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0" />
                    <span><Tr>Full commercial reproduction rights</Tr></span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Trial Box */}
            <div className="bg-[#FAF8F4] rounded-[10px] border border-[#E4DED5] p-6 space-y-2">
              <h3 className="font-['Josefin_Sans',sans-serif] text-[18px] font-semibold text-[#253331]">
                <Tr>Want to test our quality first?</Tr>
              </h3>
              <p className="text-[13px] text-[#5E6461] leading-[1.6]">
                <Tr>Send 1–2 test brackets with your style guidance. We will edit and return them free of charge so you can verify our quality before placing an order.</Tr>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
