'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Trf } from '../ui/Trf';
import { Tr } from '../ui/Tr';
import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Sparkles, Building2, Mail, User } from 'lucide-react';
import { Button } from '../ui/Button';
import { useMockStore } from '../../data/mockStore';

interface QuoteRequestDialogProps {
  isOpen: boolean;
  onClose: () => void;
  projectName?: string;
  categoryLabel?: string;
}

export const QuoteRequestDialog: React.FC<QuoteRequestDialogProps> = ({
  isOpen,
  onClose,
  projectName = '',
  categoryLabel = '',
}) => {
  const { tr } = useLanguage();
  const { addNewInquiry } = useMockStore();
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setNotes(
        projectName
          ? `Hello, I would like to request a quote for a project similar to "${projectName}" (${categoryLabel || 'Real estate visual'}).`
          : 'Hello, I would like to request a quote for visual production.'
      );
    }
  }, [isOpen, projectName, categoryLabel]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    setError(null);
    setIsSending(true);
    const result = await addNewInquiry({
      customerName: fullName.trim(),
      company: company.trim(),
      email: email.trim(),
      recipient: 'thomas',
      services: categoryLabel ? [categoryLabel] : [],
      desiredTimeline: 'Standard',
      message: `${projectName ? `Quote request for "${projectName}"\n\n` : ''}${notes.trim()}`,
    });
    setIsSending(false);
    if (!result.success) {
      setError(result.error || 'Your request was NOT sent. Please try again.');
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-dialog-title"
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FAF8F4] rounded-[12px] shadow-2xl border border-[#E4DED5] p-6 sm:p-8 overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={tr("Close dialog")}
          className="absolute top-5 right-5 p-2 rounded-full text-[#5E6461] hover:text-[#253331] hover:bg-[#F2EDE5] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#3E6665]/10 text-[#3E6665] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-['Josefin_Sans',sans-serif] text-2xl font-semibold text-[#253331]"><Tr>Quote Request Sent</Tr></h3>
            <p className="text-sm text-[#5E6461] max-w-sm mx-auto leading-relaxed">
              <Trf
                template="Thank you, {name}! Our production manager will review your brief for {project} and reply within 2 hours."
                vars={{ name: fullName, project: projectName || <Tr>your project</Tr> }}
                holeClassName={{ name: 'font-semibold text-[#253331]', project: 'font-semibold text-[#E9653B]' }}
              />
            </p>
            <div className="pt-4">
              <Button variant="primary" onClick={onClose} className="w-full">
                <Tr>Close</Tr>
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#E9653B]/10 text-[#E9653B] text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span><Tr>Reference:</Tr> <Tr>{projectName || 'Sample Project'}</Tr></span>
              </div>
              <h2 id="quote-dialog-title" className="font-['Josefin_Sans',sans-serif] text-2xl font-semibold text-[#253331]">
                <Tr>Get a similar quote</Tr>
              </h2>
              <p className="text-xs sm:text-sm text-[#5E6461] mt-1">
                <Tr>Tell us about your property and requirements. Fixed pricing with overnight delivery.</Tr>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#253331] mb-1">
                  <Tr>Full name *</Tr>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#5E6461] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder={tr("e.g. Sarah Jenkins")}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-[8px] bg-white border border-[#E4DED5] text-[#253331] placeholder:text-[#5E6461]/60 focus:outline-none focus:border-[#3E6665] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#253331] mb-1">
                    <Tr>Work email *</Tr>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#5E6461] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder={tr("name@company.com")}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-[8px] bg-white border border-[#E4DED5] text-[#253331] placeholder:text-[#5E6461]/60 focus:outline-none focus:border-[#3E6665] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#253331] mb-1">
                    <Tr>Company / Agency</Tr>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[#5E6461] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder={tr("e.g. Sotheby's")}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-[8px] bg-white border border-[#E4DED5] text-[#253331] placeholder:text-[#5E6461]/60 focus:outline-none focus:border-[#3E6665] transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#253331] mb-1">
                  <Tr>Project details / Notes</Tr>
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 text-sm rounded-[8px] bg-white border border-[#E4DED5] text-[#253331] placeholder:text-[#5E6461]/60 focus:outline-none focus:border-[#3E6665] transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <Button type="button" variant="outline" size="sm" onClick={onClose}>
                  <Tr>Cancel</Tr>
                </Button>
                {error && (
                  <p role="alert" className="mr-auto text-[13px] text-red-700">
                    <Tr>{error}</Tr>
                  </p>
                )}
                <Button
                  type="submit"
                  disabled={isSending}
                  variant="primary"
                  size="sm"
                  rightIcon={<Send className="w-3.5 h-3.5" />}
                >
                  <Tr>Request quote</Tr>
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
