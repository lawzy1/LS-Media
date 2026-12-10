'use client';
import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Layers, Box, Home } from 'lucide-react';
import { useMockStore } from '../../data/mockStore';

export interface RenderingGroup {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
  specs: string;
}

export const RENDERING_GROUPS: RenderingGroup[] = [
  {
    id: 'interior-rendering',
    title: 'Interior Rendering',
    subtitle: 'Living, Kitchen & Bespoke Spaces',
    description:
      'Photorealistic interior visualizations showcasing nuanced daylighting, authentic material texturing (wood grains, polished stone, soft fabrics), and custom millwork joinery.',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Multi-angle camera setups', 'Bespoke Scandinavian & Luxury styling', 'Natural window light simulation'],
    specs: '4K Master JPG/TIFF • 3–5 days turnaround',
  },
  {
    id: 'exterior-rendering',
    title: 'Exterior Rendering',
    subtitle: 'Residential & Commercial Architecture',
    description:
      'High-impact architectural CGI presenting facades, massing, surrounding site topography, and ambient conditions from crisp morning sun to dramatic golden hour dusk.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Daylight & twilight dusk atmospheres', 'Accurate BIM / CAD geometry', 'Lush landscaping & street context'],
    specs: 'Ultra-HD 4K/8K • 3–5 days turnaround',
  },
  {
    id: 'virtual-staging',
    title: 'Virtual Staging',
    subtitle: 'Digital Furnishing for Vacant Properties',
    description:
      'Transform cold, vacant rooms into aspirational homes with photorealistic 3D furniture, decor, and curated styling that help buyers visualize spatial scale and lifestyle.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Contemporary & Mid-century palettes', 'Exact perspective & shadow matching', 'Clear disclosure labeling'],
    specs: 'High-Res Web & Print • 24–48h delivery',
  },
  {
    id: '3d-floor-plans',
    title: '3D Floor Plans',
    subtitle: 'Cutaway Spatial Perspectives',
    description:
      'Dimensional isometric floor plans that clearly articulate room flow, wall heights, finishes, and furnished layouts for presale brochures and listing portals.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    highlights: ['Isometric 3D cutaway view', 'Accurate room dimensions & flow', 'Agency branding & custom labels'],
    specs: 'Vector PDF + 4K PNG • 48h delivery',
  },
];

export const ThreeDCapabilityGroups: React.FC = () => {
  const { navigateToContactWithContext } = useMockStore();

  const handleGroupQuote = (group: RenderingGroup) => {
    navigateToContactWithContext({
      topic: `Quote Request: ${group.title}`,
      initialMessage: `Hello, I would like to request a quote for ${group.title} (${group.subtitle}).`,
    });
  };

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-[#E4DED5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[#3E6665] bg-[#3E6665]/10 px-3 py-1 rounded-[6px]">
              3D Architectural Disciplines
            </span>
          </div>
          <h2 className="font-['Josefin_Sans',sans-serif] text-[32px] sm:text-[40px] lg:text-[46px] font-semibold text-[#253331] tracking-[-0.025em] leading-[1.15]">
            Four specialized 3D disciplines. One seamless team.
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] text-[#5E6461] leading-[1.65]">
            Crafted directly from your CAD blueprints, Revit BIM models, and architectural drawings to showcase projects before ground is broken.
          </p>
        </div>

        {/* 4 Groups Grid: 2x2 responsive grid with distinct cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {RENDERING_GROUPS.map((group, idx) => (
            <div
              key={group.id}
              className="group rounded-[12px] border border-[#E4DED5] bg-[#FAF8F4] overflow-hidden hover:border-[#3E6665]/50 transition-all shadow-2xs flex flex-col justify-between"
            >
              <div>
                {/* Visual Image */}
                <div className="relative aspect-16/10 overflow-hidden bg-[#253331]">
                  <img decoding="async"
                    src={group.image}
                    alt={group.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-[6px] bg-[#253331]/85 text-white text-[11.5px] font-medium backdrop-blur-xs">
                    0{idx + 1} &bull; {group.title}
                  </div>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-[6px] bg-black/60 text-white text-[11px] font-mono backdrop-blur-xs">
                    {group.specs}
                  </div>
                </div>

                {/* Content body */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div>
                    <h3 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[24px] font-semibold text-[#253331] leading-[1.25]">
                      {group.title}
                    </h3>
                    <p className="text-[13.5px] font-medium text-[#E9653B] mt-0.5">
                      {group.subtitle}
                    </p>
                  </div>

                  <p className="text-[14.5px] text-[#5E6461] leading-[1.65]">
                    {group.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2 pt-2 border-t border-[#E4DED5]">
                    {group.highlights.map((hl, hIdx) => (
                      <li key={hIdx} className="flex items-center gap-2.5 text-[13.5px] text-[#253331]">
                        <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action link */}
              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => handleGroupQuote(group)}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#3E6665] group-hover:text-[#E9653B] transition-colors cursor-pointer"
                >
                  <span>Request quote for {group.title}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
