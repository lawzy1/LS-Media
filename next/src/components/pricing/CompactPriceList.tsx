'use client';
import React from 'react';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import {
  PRICING_RENDER_SHOWCASE,
  PRICING_EXTERIOR_SHOWCASE,
  PRICING_VIDEO_PACKAGES,
} from '../../config/pricingShowcaseConfig';
import {
  MASTER_INTERIOR_PRODUCTS,
  MASTER_EXTERIOR_PRODUCTS,
} from '../../config/pricingMasterConfig';

interface CompactPriceListProps {
  onOpenQuote: (serviceName?: string, initialNote?: string, event?: React.MouseEvent<HTMLElement>) => void;
}

const INTERIOR_PRODUCTS = MASTER_INTERIOR_PRODUCTS;
const EXTERIOR_PRODUCTS = MASTER_EXTERIOR_PRODUCTS;

const PHOTO_VIDEO_SERVICES = [
  {
    name: 'Real Estate Photo Editing',
    description: 'Clean, balanced property photos with corrected lighting, colours and perspective.',
  },
  {
    name: '360° Photo Editing',
    description: 'Lighting and colour corrections for clear, consistent 360° photos.',
  },
  {
    name: 'Property Video Editing',
    description: 'Your footage edited into property videos or vertical reels, with stabilisation, colour grading and licensed music.',
  },
  {
    name: 'Custom Video Editing',
    description: 'A custom edit with a storyline, titles, graphics, sound design and your voiceover added.',
  },
  {
    name: 'Logo Animation',
    description: 'A short animation of your logo for video intros and outros.',
  },
  {
    name: 'Floor Plan Video',
    description: 'An animated video that guides viewers through the layout, room by room.',
  },
];

export const CompactPriceList: React.FC<CompactPriceListProps> = ({ onOpenQuote }) => {
  const masterplanPackage = PRICING_VIDEO_PACKAGES.find((pkg) => pkg.isFeaturedMasterplan);
  const standardVideoPackages = PRICING_VIDEO_PACKAGES.filter((pkg) => !pkg.isFeaturedMasterplan);

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* =========================================================================
          01. INTERIOR SECTION
         ========================================================================= */}
      <section id="interior" className="space-y-5 scroll-mt-32 print-avoid-break">
        {/* Section Header */}
        <div className="rounded-[10px] bg-white border border-[#E4DED5] p-5 sm:p-6 shadow-2xs">
          <div className="space-y-1.5">
            <h2 className="font-['Josefin_Sans',sans-serif] text-[24px] sm:text-[28px] font-bold text-[#253331] tracking-[-0.015em] leading-tight">
              Interior
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#5E6461] leading-relaxed max-w-2xl font-normal">
              High-resolution interior renders, custom styling and 3D floor plans based on your plans or photos.
            </p>
          </div>
        </div>

        {/* Interior Table (Clean 3-column table: Product, Description, Price) */}
        <div className="rounded-[10px] border border-[#E4DED5] bg-white overflow-hidden shadow-2xs">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4DED5] bg-[#FAF8F4]/80 text-[13px] font-bold text-[#3E6665]">
                  <th className="py-3.5 px-6 w-2/5">Product</th>
                  <th className="py-3.5 px-6">Description</th>
                  <th className="py-3.5 px-6 text-right whitespace-nowrap w-56">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DED5] text-[14px]">
                {INTERIOR_PRODUCTS.map((item) => (
                  <tr key={item.name} className="hover:bg-[#FAF8F4] transition-colors">
                    <td className="py-4 px-6 font-semibold text-[15px] sm:text-[16px] text-[#253331]">
                      {item.name}
                    </td>
                    <td className="py-4 px-6 text-[14px] text-[#5E6461] leading-relaxed">
                      {item.description}
                    </td>
                    <td className="py-4 px-6 text-right font-semibold text-[16px] sm:text-[17px] text-[#253331] whitespace-nowrap font-sans">
                      {item.price}{' '}
                      {item.unit && (
                        <span className="text-[13px] font-normal text-[#5E6461]">{item.unit}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden divide-y divide-[#E4DED5]">
            {INTERIOR_PRODUCTS.map((item) => (
              <div key={item.name} className="p-4 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-semibold text-[15px] text-[#253331]">{item.name}</h4>
                  <span className="font-semibold text-[16px] text-[#253331] shrink-0 font-sans">
                    {item.price}{' '}
                    {item.unit && (
                      <span className="text-xs font-normal text-[#5E6461]">{item.unit}</span>
                    )}
                  </span>
                </div>
                <p className="text-[13.5px] text-[#5E6461] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Footnotes: Furnished 3D Floor Plan & Volume Discounts */}
          <div className="px-5 sm:px-6 py-4 bg-[#FAF8F4] border-t border-[#E4DED5] text-[13px] text-[#5E6461] leading-relaxed space-y-2">
            <div>
              <strong className="font-semibold text-[#253331]">Furnished 3D Floor Plan:</strong> Price covers a standard apartment under 120 m², with 1–3 bedrooms and up to 2 bathrooms. Interior renders can be ordered from the same model for a matching look.
            </div>
            <div className="pt-2 border-t border-[#E4DED5]/70 text-[12.5px] text-[#253331]">
              <span className="font-semibold text-[#D96D47] mr-1.5">*: Volume Discounts:</span>
              <span className="text-[#5E6461]">Up to 10% volume discount for monthly orders starting from 6 renders.</span>
            </div>
          </div>
        </div>

        {/* Visual Showcase (4 Featured Interior Renders & Deliverables) */}
        <div className="pt-2 no-print">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[12.5px] font-semibold text-[#3E6665] uppercase tracking-wider">
              Interior Visual References &amp; Deliverables
            </span>
            <span className="text-[12px] text-[#7D8280]">
              Sample styles and rendering outputs
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PRICING_RENDER_SHOWCASE.map((item) => (
              <div
                key={item.id}
                className="relative rounded-[10px] overflow-hidden border border-[#E4DED5] bg-[#F2EDE5] aspect-[16/10] group select-none shadow-2xs"
              >
                <img decoding="async"
                  src={item.imageUrl}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                <span className="absolute bottom-2.5 left-3 text-[13px] font-medium text-white tracking-normal drop-shadow-xs">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          02. EXTERIOR SECTION
         ========================================================================= */}
      <section id="exterior" className="space-y-5 scroll-mt-32 print-avoid-break">
        {/* Section Header */}
        <div className="rounded-[10px] bg-white border border-[#E4DED5] p-5 sm:p-6 shadow-2xs">
          <div className="space-y-1.5">
            <h2 className="font-['Josefin_Sans',sans-serif] text-[24px] sm:text-[28px] font-bold text-[#253331] tracking-[-0.015em] leading-tight">
              Exterior
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#5E6461] leading-relaxed max-w-2xl font-normal">
              Exterior views of houses, villas, apartment blocks, offices, commercial buildings and outdoor spaces.
            </p>
          </div>
        </div>

        {/* Exterior Table (Clean 3-column table: Product, Description, Price) */}
        <div className="rounded-[10px] border border-[#E4DED5] bg-white overflow-hidden shadow-2xs">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4DED5] bg-[#FAF8F4]/80 text-[13px] font-bold text-[#3E6665]">
                  <th className="py-3.5 px-6 w-2/5">Product</th>
                  <th className="py-3.5 px-6">Description</th>
                  <th className="py-3.5 px-6 text-right whitespace-nowrap w-56">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DED5] text-[14px]">
                {EXTERIOR_PRODUCTS.map((item) => (
                  <tr key={item.name} className="hover:bg-[#FAF8F4] transition-colors">
                    <td className="py-4 px-6 font-semibold text-[15px] sm:text-[16px] text-[#253331]">
                      <div>{item.name}</div>
                      {item.note && (
                        <div className="mt-1 text-[12px] font-normal text-[#D96D47]">
                          * {item.note}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6 text-[14px] text-[#5E6461] leading-relaxed">
                      <div>{item.description}</div>
                      {item.note && (
                        <div className="mt-1 inline-block text-[12px] font-medium text-[#D96D47] bg-[#D96D47]/10 px-2 py-0.5 rounded-[4px]">
                          Note: {item.note}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right font-semibold text-[16px] sm:text-[17px] text-[#253331] whitespace-nowrap font-sans">
                      {item.price}{' '}
                      {item.unit && (
                        <span className="text-[13px] font-normal text-[#5E6461]">{item.unit}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden divide-y divide-[#E4DED5]">
            {EXTERIOR_PRODUCTS.map((item) => (
              <div key={item.name} className="p-4 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-semibold text-[15px] text-[#253331]">{item.name}</h4>
                  <span className="font-semibold text-[16px] text-[#253331] shrink-0 font-sans">
                    {item.price}{' '}
                    {item.unit && (
                      <span className="text-xs font-normal text-[#5E6461]">{item.unit}</span>
                    )}
                  </span>
                </div>
                <p className="text-[13.5px] text-[#5E6461] leading-relaxed">{item.description}</p>
                {item.note && (
                  <div className="text-[12px] font-medium text-[#D96D47] bg-[#D96D47]/10 px-2 py-0.5 rounded-[4px]">
                    Note: {item.note}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footnotes: Bird’s-eye Render, Apartment Note & Volume Discounts */}
          <div className="px-5 sm:px-6 py-4 bg-[#FAF8F4] border-t border-[#E4DED5] text-[13px] text-[#5E6461] leading-relaxed space-y-2">
            <div>
              <strong className="font-semibold text-[#253331]">Bird’s-eye Render:</strong> A view from above showing the building, site layout and surrounding area. Quoted per project depending on site scale, landscaping and project complexity.
            </div>
            <div>
              <strong className="font-semibold text-[#253331]">Apartment &amp; Commercial Buildings:</strong> Price applies to orders of 4 or more visuals of the same building.
            </div>
            <div className="pt-2 border-t border-[#E4DED5]/70 text-[12.5px] text-[#253331]">
              <span className="font-semibold text-[#D96D47] mr-1.5">*: Volume Discounts:</span>
              <span className="text-[#5E6461]">Up to 10% volume discount for monthly orders starting from 6 renders.</span>
            </div>
          </div>
        </div>

        {/* Visual Showcase (4 Featured Exterior Renders & Deliverables) */}
        <div className="pt-2 no-print">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[12.5px] font-semibold text-[#3E6665] uppercase tracking-wider">
              Exterior Visual References &amp; Deliverables
            </span>
            <span className="text-[12px] text-[#7D8280]">
              Sample architectural outputs &amp; site contexts
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PRICING_EXTERIOR_SHOWCASE.map((item) => (
              <div
                key={item.id}
                className="relative rounded-[10px] overflow-hidden border border-[#E4DED5] bg-[#F2EDE5] aspect-[16/10] group select-none shadow-2xs"
              >
                <img decoding="async"
                  src={item.imageUrl}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                <span className="absolute bottom-2.5 left-3 text-[13px] font-medium text-white tracking-normal drop-shadow-xs">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Terms Note */}
        <p className="text-[13px] text-[#5E6461] px-1 font-medium leading-relaxed">
          Prices are for individual orders. Discounts are available for larger orders and regular clients.
        </p>

        {/* Add-on / AI Motion Clip */}
        <div className="rounded-[10px] border border-[#E4DED5] bg-white overflow-hidden shadow-2xs">
          <div className="bg-[#FAF8F4] px-5 sm:px-6 py-3 border-b border-[#E4DED5] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#E9653B]" />
              <h3 className="font-['Josefin_Sans',sans-serif] text-[17px] font-bold text-[#253331] tracking-[-0.01em]">
                Add-on
              </h3>
            </div>
            <span className="text-[12px] font-sans text-[#3E6665] font-semibold bg-white px-2.5 py-0.5 rounded-[4px] border border-[#E4DED5]">
              Optional
            </span>
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4DED5] bg-[#FAF8F4]/60 text-[13px] font-bold text-[#3E6665]">
                  <th className="py-3 px-6 w-1/3">Add-on</th>
                  <th className="py-3 px-6">What’s included</th>
                  <th className="py-3 px-6 text-right whitespace-nowrap w-44">Price</th>
                  <th className="py-3 px-6 text-right whitespace-nowrap w-40">Sample</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DED5] text-[14px]">
                <tr className="hover:bg-[#FAF8F4] transition-colors">
                  <td className="py-4 px-6 font-semibold text-[15px] sm:text-[16px] text-[#253331] whitespace-nowrap">
                    AI Motion Clip
                  </td>
                  <td className="py-4 px-6 text-[14px] text-[#5E6461]">
                    Add movement to an existing image with a short AI-generated clip.
                  </td>
                  <td className="py-4 px-6 text-right font-semibold text-[17px] text-[#253331] whitespace-nowrap font-sans">
                    €10 <span className="text-[13px] font-normal text-[#5E6461]">/ clip</span>
                  </td>
                  <td className="py-4 px-6 text-right whitespace-nowrap">
                    <a
                      href="https://www.youtube.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] text-[13px] font-semibold text-[#D96D47] hover:text-white bg-white hover:bg-[#D96D47] border border-[#D96D47]/40 hover:border-[#D96D47] transition-all cursor-pointer shadow-2xs"
                      title="View YouTube sample clip"
                    >
                      <span>Watch sample</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="md:hidden p-4 space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <h4 className="font-semibold text-[15px] text-[#253331]">AI Motion Clip</h4>
              <span className="font-semibold text-[16px] text-[#253331] shrink-0 font-sans">
                €10 <span className="text-xs font-normal text-[#5E6461]">/ clip</span>
              </span>
            </div>
            <p className="text-[13.5px] text-[#5E6461]">Add movement to an existing image with a short AI-generated clip.</p>
            <div className="pt-2 flex justify-end">
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] text-[13px] font-semibold text-[#D96D47] hover:text-white bg-white hover:bg-[#D96D47] border border-[#D96D47]/40 hover:border-[#D96D47] transition-all cursor-pointer"
              >
                <span>Watch sample</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="px-5 sm:px-6 py-2.5 bg-[#FAF8F4] border-t border-[#E4DED5] text-[12.5px] text-[#5E6461]">
            Clip length and suitability are confirmed before production.
          </div>
        </div>
      </section>

      {/* =========================================================================
          03. ARCHITECTURAL ANIMATION VIDEO
         ========================================================================= */}
      <section id="architectural-animation-video" className="space-y-6 scroll-mt-32 print-avoid-break">
        {/* Section Header */}
        <div className="rounded-[10px] bg-white border border-[#E4DED5] p-5 sm:p-6 shadow-2xs">
          <div className="space-y-1.5">
            <h2 className="font-['Josefin_Sans',sans-serif] text-[24px] sm:text-[28px] font-bold text-[#253331] tracking-[-0.015em] leading-tight">
              Architectural Animation Video
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#5E6461] leading-relaxed max-w-2xl font-normal">
              Cinematic 3D animation tours, AI promotional video reels, and masterplan development visualisations.
            </p>
          </div>
        </div>

        {/* 1 & 2: Standard Video Packages (2 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {standardVideoPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-[10px] border border-[#E4DED5] bg-white p-6 sm:p-7 flex flex-col justify-between hover:border-[#3E6665]/40 transition-all shadow-2xs space-y-5 h-full"
            >
              <div className="space-y-4">
                <div>
                  <span className="text-[12px] font-sans font-semibold uppercase tracking-wider text-[#3E6665] block mb-1.5">
                    {pkg.categoryTag}
                  </span>
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[21px] sm:text-[23px] font-bold text-[#253331] leading-tight">
                    {pkg.title}
                  </h3>
                  <p className="text-[13.5px] text-[#5E6461] mt-2 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E4DED5] flex items-baseline justify-between">
                  <span className="text-[13px] text-[#5E6461] font-medium">Pricing</span>
                  <span className="font-sans font-bold text-[20px] sm:text-[22px] text-[#253331]">
                    {pkg.priceDisplay}{' '}
                    <span className="text-[13px] font-normal text-[#5E6461]">{pkg.priceUnit}</span>
                  </span>
                </div>

                <ul className="space-y-2 text-[13px] text-[#5E6461] pt-1 font-normal">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>

                {pkg.note && (
                  <p className="text-[12px] text-[#7D8280] italic leading-relaxed pt-1">
                    {pkg.note}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <a
                  href={pkg.youtubeUrl || 'https://www.youtube.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-white hover:bg-[#F2EDE5] text-[#253331] text-[14px] font-semibold border border-[#E4DED5] hover:border-[#3E6665] transition-all cursor-pointer"
                >
                  <span>Click to see</span>
                  <ExternalLink className="w-4 h-4 text-[#3E6665]" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 3. MASTERPLAN & URBAN SCALE: Development & Neighbourhood Animation (Full Width Feature Card) */}
        {masterplanPackage && (
          <div className="rounded-[10px] border border-[#3E6665]/40 bg-[#FAF8F4] p-6 sm:p-8 md:p-9 shadow-xs transition-all space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              {/* Left Column: Heading, description, price & indicative budget */}
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-[#3E6665]/10 text-[#3E6665] text-[11.5px] font-bold tracking-wider uppercase mb-2 font-sans">
                    {masterplanPackage.categoryTag}
                  </div>
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[24px] sm:text-[28px] font-bold text-[#253331] leading-tight">
                    {masterplanPackage.title}
                  </h3>
                </div>

                <p className="text-[14px] text-[#5E6461] leading-relaxed">
                  {masterplanPackage.description}
                </p>

                {masterplanPackage.subDescription && (
                  <div className="p-3.5 rounded-[8px] bg-white border border-[#E4DED5] text-[13px] text-[#3E6665] leading-relaxed">
                    {masterplanPackage.subDescription}
                  </div>
                )}

                <div className="pt-3 border-t border-[#E4DED5] space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[13px] text-[#5E6461] font-medium">Starting from</span>
                    <span className="font-sans font-bold text-[24px] text-[#253331]">
                      {masterplanPackage.priceDisplay}{' '}
                      <span className="text-[13px] font-normal text-[#5E6461]">{masterplanPackage.priceUnit}</span>
                    </span>
                  </div>
                  {masterplanPackage.indicativeBudget && (
                    <p className="text-[12.5px] text-[#D96D47] font-semibold text-right">
                      {masterplanPackage.indicativeBudget}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <a
                    href={masterplanPackage.youtubeUrl || 'https://www.youtube.com'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] bg-[#3E6665] hover:bg-[#2D4D4C] text-white text-[14px] font-semibold transition-all cursor-pointer shadow-2xs"
                  >
                    <span>Click to see</span>
                    <ExternalLink className="w-4 h-4 text-white" />
                  </a>
                </div>
              </div>

              {/* Right Column: What's included checklist & scope notes */}
              <div className="lg:col-span-7 bg-white rounded-[8px] border border-[#E4DED5] p-5 sm:p-6 space-y-4">
                <h4 className="font-['Josefin_Sans',sans-serif] text-[18px] font-bold text-[#253331] tracking-[-0.01em]">
                  {masterplanPackage.featuresHeading || "What's included:"}
                </h4>

                <ul className="space-y-3 text-[13px] sm:text-[13.5px] text-[#5E6461]">
                  {masterplanPackage.features.map((feat, idx) => {
                    const colonIndex = feat.indexOf(':');
                    const title = colonIndex !== -1 ? feat.slice(0, colonIndex + 1) : '';
                    const body = colonIndex !== -1 ? feat.slice(colonIndex + 1) : feat;

                    return (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#3E6665] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">
                          {title && <strong className="font-semibold text-[#253331]">{title} </strong>}
                          {body}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {masterplanPackage.notes && masterplanPackage.notes.length > 0 && (
                  <div className="pt-4 border-t border-[#E4DED5] space-y-1.5 text-[12px] text-[#7D8280] italic leading-relaxed">
                    {masterplanPackage.notes.map((noteText, idx) => (
                      <p key={idx}>{noteText}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <p className="text-[13px] text-[#5E6461] px-1 leading-relaxed">
          Ordering images and animation together? Ask for a combined quote based on shared scenes and production work.
        </p>
      </section>

      {/* =========================================================================
          04. PHOTO & VIDEO EDITING SECTION
         ========================================================================= */}
      <section id="photo-video-editing" className="space-y-5 scroll-mt-32 print-avoid-break">
        {/* Section Header */}
        <div className="rounded-[10px] bg-white border border-[#E4DED5] p-5 sm:p-6 shadow-2xs">
          <div className="space-y-1.5">
            <h2 className="font-['Josefin_Sans',sans-serif] text-[24px] sm:text-[28px] font-bold text-[#253331] tracking-[-0.015em] leading-tight">
              Photo &amp; Video Editing
            </h2>
            <p className="text-[14px] sm:text-[15px] text-[#5E6461] leading-relaxed max-w-2xl font-normal">
              Photo and video editing for photographers, estate agents and property media teams.
            </p>
          </div>
        </div>

        {/* Photo & Video Editing Table */}
        <div className="rounded-[10px] border border-[#E4DED5] bg-white overflow-hidden shadow-2xs">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4DED5] bg-[#FAF8F4]/80 text-[13px] font-bold text-[#3E6665]">
                  <th className="py-3.5 px-6 w-1/3">Service</th>
                  <th className="py-3.5 px-6">Description</th>
                  <th className="py-3.5 px-6 text-right whitespace-nowrap w-40">Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DED5] text-[14px]">
                {PHOTO_VIDEO_SERVICES.map((item) => (
                  <tr key={item.name} className="hover:bg-[#FAF8F4] transition-colors">
                    <td className="py-4 px-6 font-semibold text-[15px] sm:text-[16px] text-[#253331] whitespace-nowrap">
                      {item.name}
                    </td>
                    <td className="py-4 px-6 text-[14px] text-[#5E6461] leading-relaxed">
                      {item.description}
                    </td>
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => onOpenQuote(item.name, `Inquiry for ${item.name}`, e)}
                        className="inline-flex items-center justify-center px-4 py-1.5 rounded-[6px] text-[13.5px] font-semibold text-[#3E6665] hover:text-white bg-white hover:bg-[#3E6665] border border-[#E4DED5] hover:border-[#3E6665] transition-all cursor-pointer"
                      >
                        Contact
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden divide-y divide-[#E4DED5]">
            {PHOTO_VIDEO_SERVICES.map((item) => (
              <div key={item.name} className="p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-[15px] text-[#253331]">{item.name}</h4>
                  <button
                    type="button"
                    onClick={(e) => onOpenQuote(item.name, `Inquiry for ${item.name}`, e)}
                    className="px-3.5 py-1 rounded-[6px] text-[13px] font-semibold text-[#3E6665] hover:text-white bg-white hover:bg-[#3E6665] border border-[#E4DED5] transition-all cursor-pointer shrink-0"
                  >
                    Contact
                  </button>
                </div>
                <p className="text-[13.5px] text-[#5E6461] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Footer Note */}
          <div className="px-5 sm:px-6 py-3.5 bg-[#FAF8F4] border-t border-[#E4DED5]">
            <p className="text-[13px] text-[#5E6461]">
              One-off projects and recurring orders are welcome. Share a sample and your expected volume for a tailored quote.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
