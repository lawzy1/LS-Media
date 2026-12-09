'use client';
import React from 'react';
import {
  Mail,
  SlidersHorizontal,
  ArrowRight,
  FileText,
  UploadCloud,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  Send,
  ExternalLink,
} from 'lucide-react';
import { useMockStore } from '../../data/mockStore';

interface HowItWorksIllustratedProps {
  onOpenSampleProject?: () => void;
}

export const HowItWorksIllustrated: React.FC<HowItWorksIllustratedProps> = () => {
  const { setCurrentRoute } = useMockStore();

  const handleNavigateToOrder = () => {
    setCurrentRoute('/order');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const emailSubject = encodeURIComponent('Project Brief & Quote Request — LS Media');
  const emailBody = encodeURIComponent(
    'Hi LS Media Team,\n\nI would like to discuss an upcoming property project and request a quote.\n\nProject Name:\nLocation / Country:\nServices Needed (e.g. 3D Interior, Exterior, Floor Plan, Video):\nLink to Files (Google Drive, WeTransfer, Dropbox):\nPreferred Timeline:\n\nThank you!\n'
  );
  const emailHref = `mailto:thomas@ls-media.es?subject=${emailSubject}&body=${emailBody}`;

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-[#FAF8F4] border-b border-[#E4DED5] font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4 border-b border-[#E4DED5] pb-6">
          <div className="space-y-1">
            <h2 className="font-['Josefin_Sans',sans-serif] text-[32px] sm:text-[40px] lg:text-[46px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.12]">
              How it works
            </h2>
            <p className="text-base sm:text-[17px] text-[#5E6461] font-normal leading-[1.6]">
              Choose the workflow that best fits your project pace.
            </p>
          </div>

          <div className="text-xs sm:text-sm font-semibold text-[#D96D47] flex items-center gap-1.5 self-start sm:self-auto">
            <Clock className="w-4 h-4" />
            <span>Turnaround from 24–48 hours</span>
          </div>
        </div>

        {/* 2 Two Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* =========================================================================
              OPTION 01: Order by Email
          ========================================================================= */}
          <div className="bg-white rounded-[16px] border border-[#E4DED5] p-7 sm:p-9 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all group">
            <div className="space-y-6">
              {/* Option Kicker & Heading */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D96D47] block mb-2 font-['Manrope',sans-serif]">
                  OPTION 01
                </span>
                <h3 className="font-['Josefin_Sans',sans-serif] text-[26px] sm:text-[30px] lg:text-[32px] font-semibold text-[#253331] tracking-tight leading-[1.2]">
                  Order by Email
                </h3>
                <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#5E6461] leading-[1.65]">
                  Prefer personal assistance? Send us your project brief and files. Our team will review your request, prepare a quote and guide you through the process.
                </p>
              </div>

              {/* Visual Workflow Mockup: Email & Attachment Preview */}
              <div className="rounded-[12px] bg-[#FAF8F4] border border-[#E4DED5] p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between text-xs pb-2.5 border-b border-[#E4DED5]/80">
                  <div className="flex items-center gap-2 text-[#253331]">
                    <Mail className="w-4 h-4 text-[#D96D47]" />
                    <span className="font-semibold text-[13px]">Direct Studio Inbox</span>
                  </div>
                  <span className="text-[11px] text-[#3E6665] font-medium bg-[#3E6665]/10 px-2 py-0.5 rounded-full">
                    Response &lt; 2h
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-stone-500">
                    <span>Recipient:</span>
                    <span className="font-mono text-[#253331] font-medium">thomas@ls-media.es</span>
                  </div>
                  <div className="flex items-center justify-between text-stone-500">
                    <span>Subject:</span>
                    <span className="text-[#253331] font-medium truncate max-w-[200px]">Project Brief &amp; Drawings</span>
                  </div>
                </div>

                {/* File Attachment Chips */}
                <div className="pt-2 border-t border-[#E4DED5]/80 flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-white border border-[#E4DED5] text-[11px] text-[#253331]">
                    <FileText className="w-3.5 h-3.5 text-[#3E6665]" />
                    <span>Floor_Plans.dwg</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-white border border-[#E4DED5] text-[11px] text-[#253331]">
                    <FileText className="w-3.5 h-3.5 text-[#D96D47]" />
                    <span>Interior_Moodboard.pdf</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-white border border-[#E4DED5] text-[11px] text-[#253331]">
                    <UploadCloud className="w-3.5 h-3.5 text-[#5E6461]" />
                    <span>WeTransfer / Drive link</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-8">
              <a
                href={emailHref}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-[10px] bg-[#253331] hover:bg-[#1A2421] text-white text-[15px] font-semibold transition-all cursor-pointer shadow-xs group-hover:shadow-sm"
              >
                <Send className="w-4 h-4 text-[#D96D47]" />
                <span>Email Our Team</span>
              </a>
              <p className="text-[11px] text-center text-stone-400 mt-2.5">
                We review CAD, sketches, and reference photos with no obligation.
              </p>
            </div>
          </div>

          {/* =========================================================================
              OPTION 02: Build Your Order Online
          ========================================================================= */}
          <div className="bg-white rounded-[16px] border-2 border-[#D96D47]/40 p-7 sm:p-9 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group relative overflow-hidden">
            {/* Top decorative accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#D96D47]" />

            <div className="space-y-6">
              {/* Option Kicker & Heading */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D96D47] font-['Manrope',sans-serif]">
                    OPTION 02
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#D96D47] bg-[#D96D47]/10 px-2 py-0.5 rounded-full">
                    Instant Configurator
                  </span>
                </div>
                <h3 className="font-['Josefin_Sans',sans-serif] text-[26px] sm:text-[30px] lg:text-[32px] font-semibold text-[#253331] tracking-tight leading-[1.2]">
                  Build Your Order Online
                </h3>
                <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#5E6461] leading-[1.65]">
                  Select your services, add quantities and share your project files. Review your estimated costs and submit everything in one request.
                </p>
              </div>

              {/* Visual Workflow Mockup: Configurator Preview */}
              <div className="rounded-[12px] bg-[#FAF8F4] border border-[#E4DED5] p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between text-xs pb-2 border-b border-[#E4DED5]/80">
                  <div className="flex items-center gap-2 text-[#253331]">
                    <SlidersHorizontal className="w-4 h-4 text-[#D96D47]" />
                    <span className="font-semibold text-[13px]">Online Project Configurator</span>
                  </div>
                  <span className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                    Live Total
                  </span>
                </div>

                {/* Simulated service items */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between p-2 rounded-[8px] bg-white border border-[#E4DED5]/70">
                    <span className="font-medium text-[#253331]">3D Interior Render (Scandinavian)</span>
                    <span className="font-bold text-[#D96D47]">€44.95 / image</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-[8px] bg-white border border-[#E4DED5]/70">
                    <span className="font-medium text-[#253331]">3D Exterior Render (Houses &amp; Villas)</span>
                    <span className="font-bold text-[#D96D47]">€85 / image</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-[8px] bg-white border border-[#E4DED5]/70">
                    <span className="font-medium text-[#253331]">Furnished 3D Floor Plan</span>
                    <span className="font-bold text-[#D96D47]">€60 / plan</span>
                  </div>
                </div>

                <div className="pt-1.5 flex items-center justify-between text-[11px] text-[#5E6461]">
                  <span className="flex items-center gap-1 text-emerald-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Standard &amp; 36h Urgent delivery options
                  </span>
                  <span className="font-semibold text-[#253331]">Custom specifications</span>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-8">
              <button
                type="button"
                onClick={handleNavigateToOrder}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-[10px] bg-[#D96D47] hover:bg-[#C25E3A] text-white text-[15px] font-semibold transition-all cursor-pointer shadow-xs group-hover:shadow-md"
              >
                <span>Build Your Order</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="text-[11px] text-center text-stone-400 mt-2.5">
                Calculate estimates before submitting &bull; No payment required upfront
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
