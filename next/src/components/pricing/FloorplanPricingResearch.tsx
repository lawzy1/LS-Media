'use client';
import React from 'react';
import { Compass, CheckCircle2, ArrowRight, Lightbulb, FileText, Layers, ShieldCheck } from 'lucide-react';
import { useMockStore } from '../../data/mockStore';

export const FloorplanPricingResearch: React.FC = () => {
  const { navigateToContactWithContext } = useMockStore();

  const handleOrderFloorplan = (tierName: string) => {
    navigateToContactWithContext({
      topic: `Floorplan Order / Inquiry: ${tierName}`,
      initialMessage: `Hello, I would like to order or inquire about floor plans: ${tierName}. I have drawing/sketch files ready for review.`,
    });
  };

  const floorplanTiers = [
    {
      id: '2d-bw',
      name: '2D Standard Black & White',
      rate: '€15.00 – €20.00',
      unit: 'per layout / floor',
      tag: 'Essential MLS',
      popular: false,
      turnaround: '24 hours overnight',
      desc: 'Crisp technical CAD vector redraw with room dimensions, metric/imperial area calculations, door swings, and agency branding.',
      features: [
        'Precise room-by-room dimensions in m² or sq ft',
        'Wall thickness, windows, and door openings',
        'North orientation compass arrow & scale bar',
        'High-resolution print PDF (300 DPI) & web JPG',
      ],
      marketInsight: 'Standard industry price across UK, Netherlands, and Germany for MLS listings.',
    },
    {
      id: '2d-color',
      name: '2D Full Color & Textured',
      rate: '€25.00 – €35.00',
      unit: 'per layout / floor',
      tag: 'Most Popular',
      popular: true,
      turnaround: '24 hours overnight',
      desc: 'Visual marketing floor plan with natural wooden flooring textures, tile patterns, interior furniture layout, and soft drop shadows.',
      features: [
        'Photorealistic flooring textures (wood, marble, tiles)',
        'Full furniture arrangement (living, dining, kitchen, bath)',
        'Gentle depth drop-shadows for spatial separation',
        'Custom brand color palette matching agency style',
      ],
      marketInsight: 'High visual appeal for premium residential sales brochures and online portals.',
    },
    {
      id: '3d-shoebox',
      name: 'Furnished 3D Floor Plan',
      rate: '€60.00',
      unit: 'per layout / floor',
      tag: 'LS Media Standard',
      popular: false,
      turnaround: '48 to 72 hours',
      desc: 'Cutaway 3D architectural floor plan rendered with depth, real-world sunlight, wall heights, and complete 3D interior staging.',
      features: [
        'Cutaway 3D walls showing true volume and flow',
        'Raytraced natural lighting through exterior windows',
        'Fully modeled 3D furniture, appliances, and fixtures',
        'Matches LS Media Furnished 3D Floor Plan rate',
      ],
      marketInsight: 'Crucial for off-plan developments where buyers struggle to visualize 2D drawings.',
    },
    {
      id: 'site-plan',
      name: 'Site Plan & Landscape Masterplan',
      rate: '€65.00 – €110.00',
      unit: 'per site / masterplan',
      tag: 'Outdoor & Estate',
      popular: false,
      turnaround: '48 to 72 hours',
      desc: 'Comprehensive property boundary plot showing building footprint, private gardens, pool, parking bays, access driveways, and surroundings.',
      features: [
        'Exact property plot boundaries and setbacks',
        'Landscape detailing (lawns, trees, terraces, pools)',
        'Access roads, pedestrian paths, and garage bays',
        'Available in 2D textured or 3D aerial perspective',
      ],
      marketInsight: 'Standard for suburban houses, coastal villas, and multi-unit land divisions.',
    },
    {
      id: 'interactive-video',
      name: 'Animated & Interactive Floor Plan',
      rate: '€60.00 – €95.00',
      unit: 'per video / tour',
      tag: 'Motion & Tour',
      popular: false,
      turnaround: '48 hours',
      desc: 'Dynamic motion graphic drawing out the layout lines automatically or an animated footprint path synchronized with property video.',
      features: [
        'Animated drawing vector lines appearing sequentially',
        'Dynamic visitor walking route indicators',
        'Seamless integration into 16:9 property reels',
        'Hotspot embedding ready for web virtual tours',
      ],
      marketInsight: 'Surging demand on social media and high-end agency YouTube / Instagram reels.',
    },
  ];

  return (
    <section className="space-y-8 pt-8 border-t border-[#E2E8E7]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#F4F7F7] text-[#3E6665] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#E2E8E7]">
            <Compass className="w-3.5 h-3.5 text-[#E9653B]" />
            <span>Market Benchmark &amp; Service Rates</span>
          </div>
          <h2 className="font-['Josefin_Sans',sans-serif] text-[28px] sm:text-[34px] font-semibold text-[#193332] tracking-[-0.02em]">
            Architectural floor plans &amp; layout visuals
          </h2>
          <p className="text-[15px] text-[#3E6665] mt-1 max-w-2xl">
            Researched European market benchmarks and standardized studio rates for real estate floor plans — from basic 2D sketches to cutaway 3D shoebox models.
          </p>
        </div>

        <div className="text-xs text-[#3E6665] flex items-center gap-1.5 bg-[#F4F7F7] px-3 py-2 rounded-[6px] border border-[#E2E8E7]">
          <FileText className="w-4 h-4 text-[#E9653B]" />
          <span>Delivered in Vector PDF (300 DPI) &amp; Web PNG</span>
        </div>
      </div>

      {/* Floorplan Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {floorplanTiers.map((tier) => (
          <div
            key={tier.id}
            className={`rounded-[10px] bg-white p-6 flex flex-col justify-between transition-all shadow-2xs relative ${
              tier.popular
                ? 'border-2 border-[#193332] shadow-sm'
                : 'border border-[#E2E8E7] hover:border-[#193332]/30'
            }`}
          >
            {tier.popular && (
              <span className="absolute -top-3 right-6 bg-[#193332] text-white text-[10.5px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full">
                Most Requested
              </span>
            )}

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-[#F4F7F7] text-[#3E6665] border border-[#E2E8E7]">
                  {tier.tag}
                </span>
                <span className="text-[11.5px] text-[#3E6665] font-medium">
                  {tier.turnaround}
                </span>
              </div>

              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[26px] font-bold text-[#193332]">
                    {tier.rate}
                  </span>
                </div>
                <span className="text-xs text-[#3E6665] block mt-0.5">
                  {tier.unit}
                </span>

                <h3 className="font-['Josefin_Sans',sans-serif] text-[18px] font-bold text-[#193332] mt-2.5">
                  {tier.name}
                </h3>
                <p className="text-[13px] text-[#3E6665] mt-1 leading-[1.5]">
                  {tier.desc}
                </p>
              </div>

              {/* Features */}
              <div className="space-y-1.5 pt-3 border-t border-[#E2E8E7] text-[12.5px] text-[#3E6665]">
                {tier.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E9653B] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="pt-5 mt-5 border-t border-[#E2E8E7]">
              <button
                type="button"
                onClick={() => handleOrderFloorplan(tier.name)}
                className={`w-full py-2.5 rounded-[6px] text-[13px] font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                  tier.popular
                    ? 'bg-[#E9653B] hover:bg-[#D4542B] text-white'
                    : 'bg-[#F4F7F7] hover:bg-[#193332] text-[#193332] hover:text-white'
                }`}
              >
                <span>Order floor plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}

        {/* 6th Card: Research & Workflow Advice for Studio */}
        <div className="rounded-[10px] bg-gradient-to-br from-[#F4F7F7] to-[#EAF2F1] border border-[#D5E2E0] p-6 flex flex-col justify-between">
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 text-[#E9653B]">
              <Lightbulb className="w-5 h-5 fill-current/20" />
              <span className="font-['Josefin_Sans',sans-serif] text-[16px] font-bold text-[#193332]">
                Market Research &amp; Pricing Advice
              </span>
            </div>

            <div className="space-y-2.5 text-[12.5px] text-[#3E6665] leading-[1.55]">
              <p>
                <strong>Input flexibility:</strong> European clients typically send rough hand sketches with penciled room dimensions, architectural blueprints, or existing Matterport scans.
              </p>
              <p>
                <strong>Competitive sweet spot:</strong> Offering <strong>2D Color at €25–€30</strong> and <strong>Furnished 3D Floor Plan at €60</strong> positions LS Media with a 20–30% price advantage over local Western European agencies while generating healthy production margins.
              </p>
              <p>
                <strong>Upselling tip:</strong> Always bundle 2D plans with Photo Retouching sets for a seamless one-stop agency package.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#D5E2E0]">
            <span className="text-[11.5px] font-semibold text-[#193332] block">
              Redraw turnaround SLA:
            </span>
            <span className="text-[12px] text-[#3E6665]">
              Guaranteed overnight return by 09:00 AM CET
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
