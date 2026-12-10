'use client';
import React, { useState, useRef, useEffect } from 'react';
import { useMockStore } from '../../data/mockStore';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Check,
  Compass,
  Clock,
  ArrowRight,
  FileText,
  Layers,
  Sparkles,
  Play,
} from 'lucide-react';
import { BeforeAfterCarousel } from '../../components/services/BeforeAfterCarousel';
import { BeforeAfterSlider } from '../../components/ui/BeforeAfterSlider';
import { InteractiveServicesGrid } from '../../components/services/InteractiveServicesGrid';
import { PageHeader } from '../../components/layout/PageHeader';

export const ServicesPage: React.FC = () => {
  const { openQuoteModal } = useMockStore();

  // State to track which service group is expanded (accordion or independent)
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    'photo-video': false,
    '3d-rendering': false,
    animation: false,
    floorplans: false,
    'interior-styling': false,
    'photo-videography': false,
  });

  // Section references to smoothly scroll back when collapsing
  const sectionRefs = {
    'photo-video': useRef<HTMLDivElement>(null),
    '3d-rendering': useRef<HTMLDivElement>(null),
    animation: useRef<HTMLDivElement>(null),
    floorplans: useRef<HTMLDivElement>(null),
    'interior-styling': useRef<HTMLDivElement>(null),
    'photo-videography': useRef<HTMLDivElement>(null),
  };

  const toggleGroup = (groupId: keyof typeof sectionRefs) => {
    const isCurrentlyExpanded = !!expandedGroups[groupId];

    if (isCurrentlyExpanded) {
      // If collapsing, check if scrolled down past the section header
      const el = sectionRefs[groupId].current;
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top < 0) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }

    setExpandedGroups((prev) => ({
      ...prev,
      [groupId]: !isCurrentlyExpanded,
    }));
  };

  const handleRequestQuote = (srvId: string, srvName: string) => {
    openQuoteModal(srvName, `Hello, I would like to request a formal quote for ${srvName}.`);
  };

  // Tự động cuộn mượt đến nhóm dịch vụ tương ứng khi được dẫn từ Homepage hoặc URL hash
  useEffect(() => {
    const handleScrollToHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        // Tự động mở rộng phần chi tiết nếu mục có accordion
        if (hash === 'photo-video-editing') {
          setExpandedGroups((prev) => ({ ...prev, 'photo-video': true }));
        } else if (hash === '3d-rendering') {
          setExpandedGroups((prev) => ({ ...prev, '3d-rendering': true }));
        } else if (hash === 'architectural-animation') {
          setExpandedGroups((prev) => ({ ...prev, animation: true }));
        }

        const executeScroll = () => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            el.classList.add('ring-2', 'ring-[#E9653B]/50');
            setTimeout(() => {
              el.classList.remove('ring-2', 'ring-[#E9653B]/50');
            }, 2200);
          }
        };

        executeScroll();
        setTimeout(executeScroll, 100);
        setTimeout(executeScroll, 350);
      }
    };

    handleScrollToHash();
    window.addEventListener('hashchange', handleScrollToHash);
    return () => window.removeEventListener('hashchange', handleScrollToHash);
  }, []);

  return (
    <div className="bg-[#FAF8F4] text-[#253331] min-h-screen selection:bg-[#E9653B] selection:text-white">
      {/* 1. Shared PageHeader with approved Title & Subtitle */}
      <PageHeader
        title="Our Services"
        subtitle="Everything you need to present, promote and bring your property to life."
      />

      {/* Main Services List */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-16 sm:space-y-24">
        {/* =========================================================================
            GROUP 1: 3D RENDERING & OUR SERVICES (6 Main Categories with Interactive Expandable Panels)
            ========================================================================= */}
        <section
          ref={sectionRefs['3d-rendering']}
          id="3d-rendering"
          className="scroll-mt-24 rounded-[10px] border border-[#E4DED5] bg-white overflow-hidden shadow-2xs transition-all hover:border-[#3E6665]/40"
        >
          <div className="p-6 sm:p-10 lg:p-12 space-y-8">
            {/* Header / Intro */}
            <div className="max-w-3xl">
              <h2 className="font-['Josefin_Sans',sans-serif] text-[28px] sm:text-[34px] font-semibold text-[#1f3734] tracking-[-0.02em] leading-[1.2]">
                3D Rendering
              </h2>
              <p className="mt-2 text-[16px] sm:text-[17px] text-[#5E6461] font-normal leading-[1.6]">
                Photorealistic interiors and exteriors, crafted to bring your vision to life.
              </p>
            </div>

            {/* Interactive 6-Service Grid with Row-Based Expandable Panels */}
            <InteractiveServicesGrid />
          </div>
        </section>

        {/* =========================================================================
            GROUP 2: PHOTO & VIDEO EDITING
            ========================================================================= */}
        <section
          ref={sectionRefs['photo-video']}
          id="photo-video-editing"
          className="scroll-mt-24 rounded-[10px] border border-[#E4DED5] bg-white overflow-hidden shadow-2xs transition-all hover:border-[#3E6665]/40"
        >
          <div className="p-6 sm:p-10 lg:p-12 space-y-8">
            {/* Header / Intro */}
            <div className="max-w-3xl">
              <h2 className="text-[28px] sm:text-[34px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.2]">
                Photo &amp; Video Editing
              </h2>
              <p className="mt-2 text-[16px] sm:text-[17px] text-[#5E6461] font-normal leading-[1.6]">
                Professional photo and video editing for real estate and architecture.
              </p>
            </div>

            {/* Large Before/After Comparison Gallery */}
            <div className="pt-2">
              <BeforeAfterCarousel />
            </div>

            {/* Read More / Read Less Toggle */}
            <div className="pt-4 border-t border-[#E4DED5] flex items-center justify-start">
              <button
                type="button"
                onClick={() => toggleGroup('photo-video')}
                aria-expanded={expandedGroups['photo-video']}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#3E6665]/30 bg-[#FAF8F4] text-[#3E6665] hover:bg-[#3E6665]/10 hover:border-[#3E6665] text-[14px] font-semibold transition-all duration-200 cursor-pointer"
              >
                <span>{expandedGroups['photo-video'] ? 'Read less' : 'Read more'}</span>
                {expandedGroups['photo-video'] ? (
                  <ChevronUp className="w-4 h-4 text-[#3E6665]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#3E6665]" />
                )}
              </button>
            </div>

            {/* Collapsible Content */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                expandedGroups['photo-video']
                  ? 'max-h-[1200px] opacity-100 pt-6 border-t border-[#E4DED5]'
                  : 'max-h-0 opacity-0'
              }`}
            >
              <div className="space-y-6 text-[#5E6461] text-[15px] sm:text-[16px] leading-[1.7] max-w-4xl">
                <p>
                  Our editors bring over 10 years of experience working with photographers, property professionals and media companies across Europe.
                </p>
                <p>
                  Send us your raw photos along with references for your preferred lighting and exposure. We’ll deliver your edited images within one working day.
                </p>
                <p>
                  Try our photo editing service with a free test edit of up to 15 photos and see how we match your preferred style.
                </p>

                <p className="text-[13.5px] italic text-[#5E6461]/90 bg-[#FAF8F4] p-3.5 rounded-[6px] border-l-2 border-[#3E6665]">
                  Please note: The one-working-day turnaround applies to photo editing only. Video editing has a 48-hour turnaround.
                </p>

                {/* Turnaround SLA (Price removed, only turnaround 24h) */}
                <div className="pt-2">
                  <div className="bg-[#FAF8F4] p-4 rounded-[8px] border border-[#E4DED5] max-w-xs">
                    <span className="text-[12px] font-semibold text-[#5E6461] uppercase tracking-wider block">
                      Turnaround:
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Clock className="w-4 h-4 text-[#E9653B] shrink-0" />
                      <span className="text-[15px] font-semibold text-[#253331]">
                        24h
                      </span>
                    </div>
                  </div>
                </div>

                {/* What's included checklist */}
                <div className="pt-2">
                  <span className="text-[12px] font-semibold text-[#253331] uppercase tracking-wider block mb-3">
                    What&apos;s included in this group:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14.5px]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0 mt-1" />
                      <span>Exposure blending and window pulls</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0 mt-1" />
                      <span>Vertical alignment &amp; architectural lens correction</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0 mt-1" />
                      <span>Realistic sky replacement with matching reflections</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0 mt-1" />
                      <span>Cinematic walkthrough pacing, color grading &amp; music</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0 mt-1" />
                      <span>16:9 widescreen 4K masters &amp; 9:16 vertical reels</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0 mt-1" />
                      <span>Dedicated lead editor for long-term consistency</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            GROUP 3: ARCHITECTURAL ANIMATION
            ========================================================================= */}
        <section
          ref={sectionRefs['animation']}
          id="architectural-animation"
          className="scroll-mt-24 rounded-[10px] border border-[#E4DED5] bg-white overflow-hidden shadow-2xs transition-all hover:border-[#3E6665]/40"
        >
          <div className="p-6 sm:p-10 lg:p-12 space-y-8">
            {/* Header / Intro */}
            <div className="max-w-3xl">
              <h2 className="text-[28px] sm:text-[34px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.2]">
                Architectural Animation
              </h2>
              <p className="mt-2 text-[16px] sm:text-[17px] text-[#5E6461] font-normal leading-[1.6]">
                Architectural animation videos to showcase your project with motion, atmosphere and music.
              </p>
            </div>

            {/* Video / Visual Representative Showcase */}
            <div className="relative aspect-[16/9] max-w-5xl rounded-[8px] overflow-hidden bg-[#253331] border border-[#E4DED5] group">
              <img decoding="async"
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
                alt="Architectural Animation Video Preview"
                className="w-full h-full object-cover brightness-95 group-hover:scale-[1.02] transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-xs text-[#253331] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#E9653B] group-hover:text-white transition-all duration-300">
                  <Play className="w-6 h-6 fill-current translate-x-0.5" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-[13px] backdrop-blur-xs bg-black/40 px-3.5 py-2 rounded-[6px]">
                <span className="font-medium">Cinematic 3D Flythrough &amp; Motion Preview</span>
                <span className="text-white/80">4K Master • 16:9 &amp; 9:16 Social Reel</span>
              </div>
            </div>

            {/* Read More / Read Less Toggle */}
            <div className="pt-4 border-t border-[#E4DED5] flex items-center justify-start">
              <button
                type="button"
                onClick={() => toggleGroup('animation')}
                aria-expanded={expandedGroups['animation']}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#3E6665]/30 bg-[#FAF8F4] text-[#3E6665] hover:bg-[#3E6665]/10 hover:border-[#3E6665] text-[14px] font-semibold transition-all duration-200 cursor-pointer"
              >
                <span>{expandedGroups['animation'] ? 'Read less' : 'Read more'}</span>
                {expandedGroups['animation'] ? (
                  <ChevronUp className="w-4 h-4 text-[#3E6665]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#3E6665]" />
                )}
              </button>
            </div>

            {/* Collapsible Content */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                expandedGroups['animation']
                  ? 'max-h-[1000px] opacity-100 pt-6 border-t border-[#E4DED5]'
                  : 'max-h-0 opacity-0'
              }`}
            >
              <div className="space-y-6 text-[#5E6461] text-[15px] sm:text-[16px] leading-[1.7] max-w-4xl">
                <p>
                  Flythrough and walkthrough videos that bring architectural projects to life before
                  construction begins.
                </p>
                <p>
                  Ideal for presentations to investors, marketing campaigns and social media.
                </p>

                {/* Specs Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-[#FAF8F4] p-4 rounded-[8px] border border-[#E4DED5]">
                    <span className="text-[12px] font-semibold text-[#5E6461] uppercase tracking-wider block">
                      Turnaround SLA:
                    </span>
                    <span className="text-[15px] font-semibold text-[#253331] mt-1 block">
                      5 to 7 business days
                    </span>
                  </div>

                  <div className="bg-[#FAF8F4] p-4 rounded-[8px] border border-[#E4DED5]">
                    <span className="text-[12px] font-semibold text-[#5E6461] uppercase tracking-wider block">
                      Deliverables:
                    </span>
                    <span className="text-[15px] font-semibold text-[#253331] mt-1 block">
                      Full HD / 4K video, social media formats (16:9, 9:16)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            GROUP 4: FLOOR PLANS
            ========================================================================= */}
        <section
          ref={sectionRefs['floorplans']}
          id="floor-plans"
          className="scroll-mt-24 rounded-[10px] border border-[#E4DED5] bg-white p-6 sm:p-8 shadow-2xs transition-all hover:border-[#3E6665]/40"
        >
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[11px] uppercase tracking-wider bg-[#F2EDE5] px-2.5 py-0.5 rounded-full text-[#5E6461] font-semibold">
                Under development / Coming soon
              </span>
            </div>
            <h2 className="text-[24px] sm:text-[28px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.2]">
              Floor Plans
            </h2>
            <p className="mt-2 text-[15px] sm:text-[16px] text-[#5E6461] font-normal leading-[1.6]">
              Clear and accurate 2D and 3D floor plans for real estate listings and architectural presentations. Redrawn from your CAD files, sketches, or blueprints with dimensions and room labels.
            </p>
          </div>
        </section>

        {/* =========================================================================
            GROUP 5: INTERIOR DESIGN / HOME STYLING
            ========================================================================= */}
        <section
          ref={sectionRefs['interior-styling']}
          id="interior-styling"
          className="scroll-mt-24 rounded-[10px] border border-[#E4DED5] bg-white p-6 sm:p-8 shadow-2xs transition-all hover:border-[#3E6665]/40"
        >
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[11px] uppercase tracking-wider bg-[#F2EDE5] px-2.5 py-0.5 rounded-full text-[#5E6461] font-semibold">
                Under development / Coming soon
              </span>
            </div>
            <h2 className="text-[24px] sm:text-[28px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.2]">
              Interior design/ Home styling
            </h2>
            <p className="mt-2 text-[15px] sm:text-[16px] text-[#5E6461] font-normal leading-[1.6]">
              Curated furniture moodboards, material textures, paint palettes, and room styling advice to elevate properties and prepare spaces for listing or 3D production.
            </p>
          </div>
        </section>

        {/* =========================================================================
            GROUP 6: PHOTO & VIDEOGRAPHY
            ========================================================================= */}
        <section
          ref={sectionRefs['photo-videography']}
          id="photo-videography"
          className="scroll-mt-24 rounded-[10px] border border-[#E4DED5] bg-white p-6 sm:p-8 shadow-2xs transition-all hover:border-[#3E6665]/40"
        >
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-[11px] uppercase tracking-wider bg-[#F2EDE5] px-2.5 py-0.5 rounded-full text-[#5E6461] font-semibold">
                Under development / Coming soon
              </span>
            </div>
            <h2 className="text-[24px] sm:text-[28px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.2]">
              Photo &amp; videography
            </h2>
            <p className="mt-2 text-[15px] sm:text-[16px] text-[#5E6461] font-normal leading-[1.6]">
              On-site professional real estate photography and drone videography for residential, hospitality, and commercial listings.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
