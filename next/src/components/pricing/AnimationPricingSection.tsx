'use client';
import React from 'react';
import { Film, CheckCircle2, Gift, Video, Compass, Sparkles, ArrowRight, Clock, MonitorPlay } from 'lucide-react';
import { useMockStore } from '../../data/mockStore';

export const AnimationPricingSection: React.FC = () => {
  const { navigateToContactWithContext } = useMockStore();

  const handleConsultAnimation = (type: string) => {
    navigateToContactWithContext({
      topic: `3D Animation Inquiry: ${type}`,
      initialMessage: `Hello, I am interested in your 3D Animation services for ${type}. Please advise on timeline and quote.`,
    });
  };

  return (
    <section className="space-y-8 pt-8 border-t border-[#E2E8E7]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#F4F7F7] text-[#3E6665] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#E2E8E7]">
            <Film className="w-3.5 h-3.5 text-[#E9653B]" />
            <span>Motion &amp; Cinematic Walkthroughs</span>
          </div>
          <h2 className="font-['Josefin_Sans',sans-serif] text-[28px] sm:text-[34px] font-semibold text-[#193332] tracking-[-0.02em]">
            Cinematic 3D animation &amp; architectural walkthrough
          </h2>
          <p className="text-[15px] text-[#3E6665] mt-1 max-w-2xl">
            Immersive 4K motion renderings that tell a captivating story for off-plan presales, investor presentations, and luxury architectural campaigns.
          </p>
        </div>

        <div className="text-xs text-[#3E6665] flex items-center gap-1.5 bg-[#F4F7F7] px-3 py-2 rounded-[6px] border border-[#E2E8E7]">
          <MonitorPlay className="w-4 h-4 text-[#E9653B]" />
          <span>4K UHD 60fps &bull; Licensed soundtrack included</span>
        </div>
      </div>

      {/* Two Column Layout: Interior Walkthrough vs Exterior Urban Walkthrough */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Card 1: Interior 3D Walkthrough */}
        <div className="rounded-[10px] border-2 border-[#193332] bg-white p-7 sm:p-8 flex flex-col justify-between relative shadow-xs">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold uppercase tracking-wider text-white bg-[#193332] px-3 py-1 rounded-[4px]">
                Interior Walkthrough
              </span>
              <span className="text-[12px] font-semibold text-[#E9653B] bg-[#E9653B]/10 px-2.5 py-0.5 rounded-full">
                All-Inclusive Package
              </span>
            </div>

            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[38px] sm:text-[44px] font-bold text-[#193332] leading-none">
                  €100
                </span>
                <span className="text-[#3E6665] font-medium text-[16px]">
                  / m² floor area
                </span>
              </div>
              <h3 className="font-['Josefin_Sans',sans-serif] text-[20px] font-semibold text-[#193332] mt-2">
                Interior 3D Architectural Animation
              </h3>
              <p className="text-[13.5px] text-[#3E6665] mt-1 leading-[1.55]">
                Seamless 4K video walkthrough through living spaces, kitchen, bedrooms, and master bathrooms with cinematic camera movements.
              </p>
            </div>

            {/* Special Complimentary Highlight Banner */}
            <div className="p-4 rounded-[8px] bg-gradient-to-r from-[#F4F7F7] to-[#EAF2F1] border border-[#D5E2E0] space-y-1.5">
              <div className="flex items-center gap-2 text-[#193332] font-semibold text-[13.5px]">
                <Gift className="w-4 h-4 text-[#E9653B] shrink-0" />
                <span>FREE Complete Still Render Suite Included</span>
              </div>
              <p className="text-[12.5px] text-[#3E6665] leading-[1.5]">
                Includes a full set of <strong>10 to 12 complimentary high-resolution 4K still renders</strong> covering every interior space (saving over €400+ compared to a la carte ordering).
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-2.5 text-[13.5px] text-[#3E6665] pt-2 border-t border-[#E2E8E7]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <span><strong>Resolution:</strong> 4K Ultra-HD (3840×2160) at fluid 30/60 fps</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <span><strong>Lighting &amp; Physics:</strong> Raytraced global illumination, natural sunlight &amp; warm night lighting pass</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <span><strong>Audio:</strong> Royalty-free background soundtrack &amp; subtle ambient Foley effects</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <span><strong>Workflow:</strong> 2 review milestones (Wireframe camera flight + Final color &amp; texture grading)</span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              type="button"
              onClick={() => handleConsultAnimation('Interior 3D Walkthrough (€100/m²)')}
              className="w-full py-3.5 rounded-[8px] bg-[#E9653B] hover:bg-[#D4542B] text-white text-[14px] font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Book interior animation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Card 2: Exterior & Urban Streetscape Walkthrough */}
        <div className="rounded-[10px] border border-[#E2E8E7] bg-white p-7 sm:p-8 flex flex-col justify-between hover:border-[#193332]/30 transition-all shadow-xs">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#3E6665] bg-[#F4F7F7] px-3 py-1 rounded-[4px] border border-[#E2E8E7]">
                Exterior &amp; Urban Masterplan
              </span>
              <span className="text-[12px] font-semibold text-[#3E6665] bg-[#F4F7F7] px-2.5 py-0.5 rounded-full border border-[#E2E8E7]">
                Project-Scale Based
              </span>
            </div>

            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[34px] sm:text-[40px] font-bold text-[#193332] leading-none">
                  From €30
                </span>
                <span className="text-[#3E6665] font-medium text-[15px]">
                  / sec &bull; or from €950 / 30s clip
                </span>
              </div>
              <h3 className="font-['Josefin_Sans',sans-serif] text-[20px] font-semibold text-[#193332] mt-2">
                Exterior &amp; Neighborhood Streetscape Walkthrough
              </h3>
              <p className="text-[13.5px] text-[#3E6665] mt-1 leading-[1.55]">
                Why not per m²? Exterior masterplans cover vast footprint scales. We price dynamically by animation duration and neighborhood context scope to offer the best value.
              </p>
            </div>

            {/* Scope breakdown tiers */}
            <div className="rounded-[8px] border border-[#E2E8E7] divide-y divide-[#E2E8E7] text-[13px] bg-[#F9FBFA]">
              <div className="p-3 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-[#193332] block">Single Villa, Facade &amp; Garden</span>
                  <span className="text-[12px] text-[#3E6665]">Architecture, terrace, swimming pool, landscape</span>
                </div>
                <span className="font-mono font-bold text-[#193332] shrink-0">€850 – €1,200</span>
              </div>

              <div className="p-3 flex items-center justify-between">
                <div>
                  <span className="font-semibold text-[#193332] block">Streetscape &amp; Surrounding Blocks</span>
                  <span className="text-[12px] text-[#3E6665]">Multi-building facades, streets, moving cars &amp; trees</span>
                </div>
                <span className="font-mono font-bold text-[#193332] shrink-0">€1,800 – €3,200</span>
              </div>

              <div className="p-3 flex items-center justify-between bg-white">
                <div>
                  <span className="font-semibold text-[#193332] block">High-Volume Masterplan / Township</span>
                  <span className="text-[12px] text-[#3E6665]">Large development with drone flyover simulations</span>
                </div>
                <span className="text-[12px] font-bold text-[#E9653B] shrink-0">Bespoke Volume Quote</span>
              </div>
            </div>

            {/* Feature List */}
            <div className="space-y-2.5 text-[13.5px] text-[#3E6665] pt-1">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <span><strong>Surrounding Context:</strong> Accurate satellite matching &amp; adjacent neighborhood modeling</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <span><strong>Dynamic Elements:</strong> Wind-animated foliage, realistic water ripples, vehicles &amp; 3D pedestrians</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <span><strong>Time of Day:</strong> Dynamic transitions from crisp daylight to twilight dusk illumination</span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              type="button"
              onClick={() => handleConsultAnimation('Exterior & Neighborhood Walkthrough')}
              className="w-full py-3.5 rounded-[8px] border border-[#E2E8E7] hover:border-[#193332] text-[14px] font-semibold text-[#193332] transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Request exterior animation quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
