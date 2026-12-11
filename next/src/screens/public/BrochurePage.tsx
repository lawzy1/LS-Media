'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../../components/ui/Tr';
import { media } from '../../lib/media';
import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Download, Play, ExternalLink, X } from 'lucide-react';
import { useMockStore } from '../../data/mockStore';

export const BrochurePage: React.FC = () => {
  const { tr } = useLanguage();
  const { openQuoteModal } = useMockStore();
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);

  // Trigger print / save as PDF
  const handlePrint = () => {
    window.print();
  };

  // Image fallback helper
  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>, fallbackSrc: string) => {
    if (e.currentTarget.src !== fallbackSrc) {
      e.currentTarget.src = fallbackSrc;
    }
  };

  return (
    <div className="bg-[#FAF8F4] text-[#253331] min-h-screen relative font-['Manrope',sans-serif]">
      {/* =========================================================================
          PRINT & SCREEN STYLES:
          - Screen: Normal website container, full-width responsive flowing sections.
          - Print: Strictly 3 paginated A4 portrait pages (210mm x 297mm) with proper breaks.
         ========================================================================= */}
      <style>{`
        /* CSS Brand Variables */
        :root {
          --ivory: #F7F5F1;
          --paper: #FCFAF7;
          --green: #263C38;
          --green-brand: #476565;
          --orange: #D96D47;
          --muted: #697772;
          --rule: #DAD7CF;
          --hfont: 'Josefin Sans', sans-serif;
          --bfont: 'Manrope', sans-serif;
        }

        @media screen {
          .print-only-layout {
            display: none !important;
          }
          .web-screen-layout {
            display: block !important;
          }
        }

        /* Print-specific layout: strictly 3-page A4 portrait */
        @page {
          size: A4 portrait;
          margin: 0;
        }

        @media print {
          /* Hide all screen UI: navigation, headers, footers, banners, toolbars */
          header, nav, footer, .prototype-banner, .scroll-to-top, .no-print, [aria-label="Prototype Role Banner"] {
            display: none !important;
          }

          html, body, #root, .min-h-screen {
            width: 210mm !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            color: #263C38 !important;
          }

          .web-screen-layout {
            display: none !important;
          }

          .print-only-layout {
            display: block !important;
            width: 210mm !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .ls-print-page-holder {
            width: 210mm !important;
            height: 297mm !important;
            margin: 0 !important;
            padding: 0 !important;
            page-break-after: always !important;
            break-after: page !important;
          }

          .ls-print-page-holder:last-child {
            page-break-after: auto !important;
            break-after: auto !important;
          }

          .ls-a4-page {
            background: #FCFAF7 !important;
            width: 210mm !important;
            height: 297mm !important;
            padding: 13.5mm 14mm 12mm !important;
            box-sizing: border-box !important;
            display: flex !important;
            flex-direction: column !important;
            overflow: hidden !important;
            color: #263C38 !important;
            font-family: 'Manrope', sans-serif !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          .ls-a4-page * {
            box-sizing: border-box !important;
          }

          .ls-a4-page :where(h1, h2, h3, h4, p, figure, address) {
            margin: 0 !important;
          }

          .ls-a4-page :where(h1, h2, h3, h4) {
            font-family: 'Josefin Sans', sans-serif !important;
            font-weight: 600 !important;
            color: #263C38 !important;
          }

          .ls-a4-page p {
            line-height: 1.52 !important;
            font-size: 9.2pt !important;
            color: #697772 !important;
          }
        }
      `}</style>

      {/* =========================================================================
          LAYOUT 1: WEBSITE BROCHURE (ONE CONTINUOUS, VERTICALLY SCROLLING WEBPAGE)
          Uses standard website container (max-w-7xl / 1280px), generous whitespace,
          large responsive images, 1-2 columns per section, thin dividers, and NO A4 pages.
         ========================================================================= */}
      <div className="web-screen-layout no-print">
        {/* 1. Shared PageHeader with approved Title & Subtitle */}
        <PageHeader
          title={tr("Brochure")}
          subtitle="Creative Visual Solutions for Real Estate, Architecture & Property Developments."
        />

        {/* Action Bar: Download PDF & Actions aligned with container */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] text-[#5E6461] font-medium">
              <Tr>Digital Catalogue &amp; Commercial Conditions</Tr>
            </span>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] bg-[#476565] hover:bg-[#344B4B] text-white text-[13.5px] font-semibold shadow-xs transition-colors cursor-pointer"
                title={tr("Download / print official A4 PDF")}
              >
                <Download className="w-4 h-4" />
                <span><Tr>Download PDF</Tr></span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. Cover Story & About The Studio (2-Column Editorial Spread) */}
        <section className="py-12 sm:py-16 border-b border-[#E4DED5] bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              {/* Left Column: Studio Narrative */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <div className="w-12 h-0.5 bg-[#D96D47] mb-3" />
                  <span className="text-[12px] font-bold uppercase tracking-wider text-[#476565]">
                    <Tr>Our Background &amp; Philosophy</Tr>
                  </span>
                  <h2 className="font-['Josefin_Sans',sans-serif] text-[28px] sm:text-[38px] font-semibold text-[#1f3734] leading-[1.15]">
                    <Tr>The Studio Behind the Visuals</Tr>
                  </h2>
                </div>

                <div className="space-y-4 text-[15px] sm:text-[16px] text-[#5E6461] leading-[1.7] max-w-2xl font-normal">
                  <p>
                    <Tr>Our story began in Vietnam in 2019, with a background in interior design and construction. What started
                    as a small, dedicated team grew into a specialized visual production studio serving real estate developers,
                    architects and marketing agencies across Spain, the Netherlands and Belgium.</Tr>
                  </p>
                  <p>
                    <Tr>In 2025, we established LS Media Innovations SL in Alicante, Spain. Today, our European client direction
                    team and our Vietnam production hub work together under the same ownership.</Tr>
                  </p>
                  <p className="font-semibold text-[#1f3734] text-[16px] sm:text-[17px] pt-1">
                    <Tr>One team. From the first brief to the final image.</Tr>
                  </p>
                </div>

                {/* 3 Value Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                  <div className="p-3.5 rounded-[8px] bg-[#FAF8F4] border border-[#E4DED5] space-y-1">
                    <span className="text-[#D96D47] text-lg font-bold">⌂</span>
                    <strong className="block text-[13px] font-bold text-[#1f3734]">
                      <Tr>Interior &amp; Exterior</Tr>
                    </strong>
                    <p className="text-[12px] text-[#697772]"><Tr>Photorealistic 3D visualization for all spaces</Tr></p>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#FAF8F4] border border-[#E4DED5] space-y-1">
                    <span className="text-[#D96D47] text-lg font-bold">◉</span>
                    <strong className="block text-[13px] font-bold text-[#1f3734]">
                      <Tr>Marketing &amp; Editing</Tr>
                    </strong>
                    <p className="text-[12px] text-[#697772]"><Tr>Launch films, social reels &amp; photo retouching</Tr></p>
                  </div>

                  <div className="p-3.5 rounded-[8px] bg-[#FAF8F4] border border-[#E4DED5] space-y-1">
                    <span className="text-[#D96D47] text-lg font-bold">◇</span>
                    <strong className="block text-[13px] font-bold text-[#1f3734]">
                      <Tr>Tailored Scale</Tr>
                    </strong>
                    <p className="text-[12px] text-[#697772]"><Tr>Individual residences to urban masterplans</Tr></p>
                  </div>
                </div>
              </div>

              {/* Right Column: Large Architectural Photograph */}
              <div className="lg:col-span-5">
                <figure className="space-y-2.5">
                  <div className="rounded-[12px] overflow-hidden border border-[#E4DED5] shadow-sm bg-[#F2EDE5] aspect-[16/10]">
                    <img decoding="async"
                      src={media("/assets/Cover photo.png")}
                      onError={(e) => handleImgError(e, media('/assets/landing-hero-cover.jpg'))}
                      alt={tr("Contemporary Mediterranean luxury residence and pool")}
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                  </div>
                  <figcaption className="text-left text-[13px] text-[#5E6461] flex items-center justify-between px-1">
                    <span className="font-medium"><Tr>Modern Coastal Luxury Residence</Tr></span>
                    <span className="text-[12px] text-[#D96D47] font-semibold"><Tr>LS Media Project Work</Tr></span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Section: 3D Architectural Visualisation */}
        <section className="py-14 sm:py-20 border-b border-[#E4DED5] bg-[#FAF8F4]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
            {/* Section Header */}
            <div className="border-t-2 border-[#D96D47] pt-5 max-w-3xl space-y-2">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#476565]">
                <Tr>Services &amp; Pricing · Part 01</Tr>
              </span>
              <h2 className="font-['Josefin_Sans',sans-serif] text-[30px] sm:text-[40px] font-semibold text-[#1f3734] leading-tight">
                <Tr>3D Architectural Visualisation</Tr>
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#5E6461] leading-relaxed font-normal">
                <Tr>High-resolution interior and exterior visuals, created to showcase every detail of your property.</Tr>
              </p>
            </div>

            {/* Subsection 01: Interior Rendering */}
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[#D96D47] font-bold text-lg font-mono">01</span>
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[26px] font-semibold text-[#1f3734]">
                    <Tr>Interior Rendering</Tr>
                  </h3>
                </div>
                <p className="text-[14px] text-[#5E6461]">
                  <Tr>Interior renders and bespoke styling created from your drawings, photos or curated moodboard.</Tr>
                </p>
              </div>

              {/* 2-Column Grid: Standard Styles vs Custom & Luxury Styling */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {/* Standard Interior Styles */}
                <div className="rounded-[10px] border border-[#E4DED5] bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#F2EDE5]">
                      <img decoding="async"
                        src={media("/assets/Interior design.png")}
                        onError={(e) => handleImgError(e, media('/assets/3D Rendering.jpg'))}
                        alt={tr("Standard Interior Styles")}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-2 pt-1 border-b border-[#E4DED5] pb-2">
                      <b className="font-['Josefin_Sans',sans-serif] text-[18px] sm:text-[19px] text-[#1f3734]">
                        <Tr>3D Interior Render *</Tr>
                      </b>
                      <span className="text-[17px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] whitespace-nowrap">
                        <Tr>€44.95 / image</Tr>
                      </span>
                    </div>
                    <p className="text-[13.5px] text-[#5E6461] leading-relaxed">
                      <Tr>Choose from our curated style library (Scandinavian, Japandi, Warm Minimalist, Coastal), or share reference images to guide the overall look.</Tr>
                    </p>
                  </div>
                </div>

                {/* Custom & Luxury Styling */}
                <div className="rounded-[10px] border border-[#E4DED5] bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#F2EDE5]">
                      <img decoding="async"
                        src={media("/assets/3D Rendering.jpg")}
                        onError={(e) => handleImgError(e, media('/assets/Slide 01_03.jpg'))}
                        alt={tr("3D Interior Render — Custom Styling")}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-2 pt-1 border-b border-[#E4DED5] pb-2">
                      <b className="font-['Josefin_Sans',sans-serif] text-[18px] sm:text-[19px] text-[#1f3734]">
                        <Tr>3D Interior Render — Custom Styling *</Tr>
                      </b>
                      <span className="text-[17px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] whitespace-nowrap">
                        <Tr>€75 / image</Tr>
                      </span>
                    </div>
                    <p className="text-[13.5px] text-[#5E6461] leading-relaxed">
                      <Tr>High-end interior renders with bespoke furniture selections and luxury styling — Hotel Chic, Mid-Century Modern, and signature residential spaces.</Tr>
                    </p>
                  </div>
                </div>
              </div>

              {/* Volume Discount Callout */}
              <div className="rounded-[8px] bg-[#F3EFEA] border border-[#E4DED5] p-3.5 sm:p-4 text-center text-[13px] sm:text-[13.5px] text-[#476565] font-medium">
                <span className="font-bold text-[#D96D47] mr-2"><Tr>*: Volume Discounts:</Tr></span>
                <Tr>Up to 10% volume discount for monthly orders starting from 6 renders.</Tr>
              </div>
            </div>

            {/* Subsection 02: Exterior Rendering & Spatial Views */}
            <div className="space-y-6 pt-6 border-t border-[#E4DED5]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[#D96D47] font-bold text-lg font-mono">02</span>
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[26px] font-semibold text-[#1f3734]">
                    <Tr>Exterior Rendering &amp; Spatial Views</Tr>
                  </h3>
                </div>
                <p className="text-[14px] text-[#5E6461]">
                  <Tr>Exterior views of houses, villas, apartment blocks, offices, commercial developments and outdoor spaces.</Tr>
                </p>
              </div>

              {/* 2 Columns: Houses & Villas vs Garden & Terrace */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {/* Houses & Villas */}
                <div className="rounded-[10px] border border-[#E4DED5] bg-white p-5 sm:p-6 shadow-xs space-y-3">
                  <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#F2EDE5]">
                    <img decoding="async"
                      src={media("/assets/Architectural animation Video_.jpg")}
                      onError={(e) => handleImgError(e, media('/assets/landing-hero-cover.jpg'))}
                      alt={tr("3D Exterior Render — Houses & Villas")}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-2 border-b border-[#E4DED5] pb-2">
                    <b className="font-['Josefin_Sans',sans-serif] text-[18px] text-[#1f3734]">
                      <Tr>3D Exterior Render — Houses &amp; Villas *</Tr>
                    </b>
                    <span className="text-[17px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] whitespace-nowrap">
                      <Tr>€85 / image</Tr>
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#5E6461] leading-relaxed">
                    <Tr>Exterior views of detached houses, townhouses and private villas, including immediate landscaping and surroundings.</Tr>
                  </p>
                </div>

                {/* Garden & Terrace Render */}
                <div className="rounded-[10px] border border-[#E4DED5] bg-white p-5 sm:p-6 shadow-xs space-y-3">
                  <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#F2EDE5]">
                    <img decoding="async"
                      src={media("/assets/landing-hero-cover.jpg")}
                      onError={(e) => handleImgError(e, media('/assets/Cover photo.png'))}
                      alt={tr("Garden & Terrace Render")}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-2 border-b border-[#E4DED5] pb-2">
                    <b className="font-['Josefin_Sans',sans-serif] text-[18px] text-[#1f3734]">
                      <Tr>Garden &amp; Terrace Render</Tr>
                    </b>
                    <span className="text-[17px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] whitespace-nowrap">
                      <Tr>€55 / image</Tr>
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#5E6461] leading-relaxed">
                    <Tr>Private gardens, terraces, patios, swimming pools, balconies and outdoor entertaining areas.</Tr>
                  </p>
                </div>
              </div>

              {/* Wide Card: Apartment & Commercial Buildings */}
              <div className="rounded-[10px] border border-[#E4DED5] bg-white p-5 sm:p-6 shadow-xs">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5">
                    <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#F2EDE5]">
                      <img decoding="async"
                        src={media("/assets/Cover.png")}
                        onError={(e) => handleImgError(e, media('/assets/Cover photo.png'))}
                        alt={tr("3D Exterior Render — Apartment & Commercial Buildings")}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-7 space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2 border-b border-[#E4DED5] pb-2">
                      <b className="font-['Josefin_Sans',sans-serif] text-[19px] text-[#1f3734]">
                        <Tr>3D Exterior Render — Apartment &amp; Commercial Buildings</Tr>
                      </b>
                      <span className="text-[17px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] whitespace-nowrap">
                        <Tr>€95 / image</Tr>
                      </span>
                    </div>
                    <p className="text-[13.5px] text-[#5E6461] leading-relaxed">
                      <Tr>Façade and environmental visuals for multi-unit apartment complexes, offices, retail and commercial developments.</Tr>
                    </p>
                    <div className="inline-block px-2.5 py-1 rounded bg-[#D96D47]/10 text-[#D96D47] text-[12px] font-semibold">
                      <Tr>Price applies to orders of 4 or more visuals of the same building.</Tr>
                    </div>
                  </div>
                </div>
              </div>

              {/* Spatial Floor Plans, 360 & Bird's-Eye Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-6 pt-2">
                {/* 3D Floor Plan */}
                <div className="p-5 rounded-[10px] border border-[#E4DED5] bg-white space-y-3">
                  <div className="flex items-baseline justify-between border-b border-[#E4DED5] pb-2">
                    <b className="font-['Josefin_Sans',sans-serif] text-[17px] text-[#1f3734]">
                      <Tr>Furnished 3D Floor Plan</Tr>
                    </b>
                    <span className="text-[16px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif]">
                      <Tr>€60 / floor plan</Tr>
                    </span>
                  </div>
                  <p className="text-[13px] text-[#5E6461] leading-relaxed">
                    <Tr>A furnished, top-down view that makes the layout easy to understand. Dimensions can be added.</Tr>
                  </p>
                </div>

                {/* 360° Interior Render */}
                <div className="p-5 rounded-[10px] border border-[#E4DED5] bg-white space-y-3">
                  <div className="flex items-baseline justify-between border-b border-[#E4DED5] pb-2">
                    <b className="font-['Josefin_Sans',sans-serif] text-[17px] text-[#1f3734]">
                      <Tr>360° Interior Render</Tr>
                    </b>
                    <span className="text-[16px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif]">
                      <Tr>€55 / panorama</Tr>
                    </span>
                  </div>
                  <p className="text-[13px] text-[#5E6461] leading-relaxed">
                    <Tr>A 360° view that lets you look around the room. Ready for interactive web tours and presentations.</Tr>
                  </p>
                </div>

                {/* Bird’s-Eye Project View */}
                <div className="p-5 rounded-[10px] border border-[#E4DED5] bg-white space-y-3">
                  <div className="flex items-baseline justify-between border-b border-[#E4DED5] pb-2">
                    <b className="font-['Josefin_Sans',sans-serif] text-[17px] text-[#1f3734]">
                      <Tr>Bird’s-eye Render</Tr>
                    </b>
                    <span className="text-[16px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif]">
                      <Tr>Quoted per project</Tr>
                    </span>
                  </div>
                  <p className="text-[13px] text-[#5E6461] leading-relaxed">
                    <Tr>A view from above showing the building, site layout, access roads and surrounding neighbourhood context.</Tr>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Section: Supporting Services (Property Marketing, AI Renders, Video Animation & CTA) */}
        <section className="py-14 sm:py-20 border-b border-[#E4DED5] bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
            {/* Section Header */}
            <div className="border-t-2 border-[#D96D47] pt-5 max-w-3xl space-y-2">
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#476565]">
                <Tr>Services &amp; Pricing · Part 02</Tr>
              </span>
              <h2 className="font-['Josefin_Sans',sans-serif] text-[30px] sm:text-[40px] font-semibold text-[#1f3734] leading-tight">
                <Tr>Supporting Services</Tr>
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#5E6461] leading-relaxed font-normal">
                <Tr>A complete range of visual content to market, present and enhance every property launch.</Tr>
              </p>
            </div>

            {/* Subsection 01: Property Marketing & Editing (Photo Editing, Video Editing, Virtual Staging) */}
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[#D96D47] font-bold text-lg font-mono">01</span>
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[26px] font-semibold text-[#1f3734]">
                    <Tr>Property Marketing &amp; Editing</Tr>
                  </h3>
                </div>
                <p className="text-[14px] text-[#5E6461]">
                  <Tr>High-volume professional photo retouching, video post-production and digital virtual staging.</Tr>
                </p>
              </div>

              {/* 3-Card Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Photo Editing */}
                <div className="p-5 rounded-[10px] border border-[#E4DED5] bg-[#FAF8F4] space-y-3">
                  <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#F2EDE5]">
                    <img decoding="async"
                      src={media("/assets/Photo video editing.jpg")}
                      onError={(e) => handleImgError(e, media('/assets/photo-03-after-web.jpg'))}
                      alt={tr("Real estate photo editing")}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <b className="block font-['Josefin_Sans',sans-serif] text-[17px] text-[#1f3734]">
                    <Tr>Real Estate &amp; 360° Photo Editing</Tr>
                  </b>
                  <p className="text-[13px] text-[#5E6461] leading-relaxed">
                    <Tr>Clean, balanced property photos with corrected lighting, window pulls, sky replacement, verticals and colour grading.</Tr>
                  </p>
                  <span className="text-[14px] font-bold text-[#D96D47] block pt-1"><Tr>From €1.60 / photo</Tr></span>
                </div>

                {/* Video Editing */}
                <div className="p-5 rounded-[10px] border border-[#E4DED5] bg-[#FAF8F4] space-y-3">
                  <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#F2EDE5]">
                    <img decoding="async"
                      src={media("/assets/Photo video graphy_.png")}
                      onError={(e) => handleImgError(e, media('/assets/Photo video editing.jpg'))}
                      alt={tr("Property video editing")}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <b className="block font-['Josefin_Sans',sans-serif] text-[17px] text-[#1f3734]">
                    <Tr>Property Video &amp; Social Reels</Tr>
                  </b>
                  <p className="text-[13px] text-[#5E6461] leading-relaxed">
                    <Tr>Raw footage edited into cinematic 16:9 property films or vertical 9:16 social reels with stabilisation and licensed music.</Tr>
                  </p>
                  <span className="text-[14px] font-bold text-[#D96D47] block pt-1"><Tr>Project quotation</Tr></span>
                </div>

                {/* Virtual Staging */}
                <div className="p-5 rounded-[10px] border border-[#E4DED5] bg-[#FAF8F4] space-y-3">
                  <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#F2EDE5]">
                    <img decoding="async"
                      src={media("/assets/slide 02 after.jpg")}
                      onError={(e) => handleImgError(e, media('/assets/slide-02-after.jpg'))}
                      alt={tr("Virtual staging and digital renovation")}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <b className="block font-['Josefin_Sans',sans-serif] text-[17px] text-[#1f3734]">
                    <Tr>Virtual Staging &amp; Renovation</Tr>
                  </b>
                  <p className="text-[13px] text-[#5E6461] leading-relaxed">
                    <Tr>Realistic digital furnishing and architectural finishes for empty or outdated properties. Inspires potential buyers.</Tr>
                  </p>
                  <span className="text-[14px] font-bold text-[#D96D47] block pt-1"><Tr>From €39.95 / space</Tr></span>
                </div>
              </div>
            </div>

            {/* Subsection 02: AI-Generated Renders & Motion (Kept Separate as Required) */}
            <div className="space-y-6 pt-6 border-t border-[#E4DED5]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[#D96D47] font-bold text-lg font-mono">02</span>
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[26px] font-semibold text-[#1f3734]">
                    <Tr>AI-Generated Renders &amp; Motion Clips</Tr>
                  </h3>
                </div>
                <p className="text-[14px] text-[#5E6461]">
                  <Tr>Quick, flexible concept visuals and dynamic motion loops for social media campaigns.</Tr>
                </p>
              </div>

              {/* 2-Column Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {/* AI Interior Visual */}
                <div className="p-5 sm:p-6 rounded-[10px] border border-[#E4DED5] bg-[#FAF8F4] space-y-3">
                  <div className="flex items-baseline justify-between border-b border-[#E4DED5] pb-2">
                    <b className="font-['Josefin_Sans',sans-serif] text-[18px] text-[#1f3734]">
                      <Tr>AI Interior Visual</Tr>
                    </b>
                    <span className="text-[17px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif]">
                      <Tr>€9.95 / image</Tr>
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#5E6461] leading-relaxed">
                    <Tr>Fast, flexible AI visuals verified by our 3D team for proportions, furniture scale and layout. Designed for early visual exploration.</Tr>
                  </p>
                  <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#F2EDE5]">
                    <img decoding="async"
                      src={media("/assets/Slide 01_03.jpg")}
                      onError={(e) => handleImgError(e, media('/assets/Interior design.png'))}
                      alt={tr("AI Interior Visual sample")}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* AI Motion Clip */}
                <div className="p-5 sm:p-6 rounded-[10px] border border-[#E4DED5] bg-[#FAF8F4] space-y-3">
                  <div className="flex items-baseline justify-between border-b border-[#E4DED5] pb-2">
                    <b className="font-['Josefin_Sans',sans-serif] text-[18px] text-[#1f3734]">
                      <Tr>AI Motion Clip (Add-on)</Tr>
                    </b>
                    <span className="text-[17px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif]">
                      <Tr>€10 / clip</Tr>
                    </span>
                  </div>
                  <p className="text-[13.5px] text-[#5E6461] leading-relaxed">
                    <Tr>Add movement and cinematic camera drift to an existing 3D still render. Perfect for social media stories and reels.</Tr>
                  </p>
                  <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#F2EDE5]">
                    <img decoding="async"
                      src={media("/assets/Cover photo.png")}
                      onError={(e) => handleImgError(e, media('/assets/landing-hero-cover.jpg'))}
                      alt={tr("AI Motion Clip sample")}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Subsection 03: Architectural Animation Video */}
            <div className="space-y-6 pt-6 border-t border-[#E4DED5]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[#D96D47] font-bold text-lg font-mono">03</span>
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[26px] font-semibold text-[#1f3734]">
                    <Tr>Architectural Animation Video</Tr>
                  </h3>
                </div>
                <p className="text-[14px] text-[#5E6461]">
                  <Tr>Cinematic 3D animation tours, AI promotional video reels, and masterplan development visualisations.</Tr>
                </p>
              </div>

              {/* Video Preview & Packages */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FAF8F4] border border-[#E4DED5] rounded-[12px] p-6 sm:p-8">
                {/* Video Thumbnail */}
                <div className="lg:col-span-6">
                  <div
                    className="relative rounded-[10px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-black group cursor-pointer shadow-sm select-none"
                    onClick={() => setIsVideoModalOpen(true)}
                    title={tr("Click to watch architectural animation video preview")}
                  >
                    <img loading="lazy" decoding="async"
                      src={media("/assets/Architectural animation Video_.jpg")}
                      onError={(e) => handleImgError(e, media('/assets/Cover.png'))}
                      alt={tr("Architectural animation preview poster")}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-[#D96D47] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-white translate-x-0.5" />
                      </div>
                    </div>
                    <span className="absolute bottom-3 left-3 bg-black/75 text-white text-[11px] px-2.5 py-1 rounded font-['Manrope'] font-semibold">
                      <Tr>Watch Video Preview (0:45)</Tr>
                    </span>
                  </div>
                </div>

                {/* 3 Video Packages */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="border-b border-[#E4DED5] pb-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-['Josefin_Sans',sans-serif] text-[17px] font-bold text-[#1f3734]">
                        <Tr>Full Visualisation Film (90–120s · 4K)</Tr>
                      </h4>
                      <span className="text-[15px] font-bold text-[#D96D47]">€800–€2,000</span>
                    </div>
                    <p className="text-[13px] text-[#5E6461] mt-0.5">
                      <Tr>Cinematic 3D interior walkthrough &amp; exterior flythrough with surroundings and sound design.</Tr>
                    </p>
                  </div>

                  <div className="border-b border-[#E4DED5] pb-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-['Josefin_Sans',sans-serif] text-[17px] font-bold text-[#1f3734]">
                        <Tr>AI Promotional Video (45–60s · 2K / Reels)</Tr>
                      </h4>
                      <span className="text-[15px] font-bold text-[#D96D47]"><Tr>Starting from €150</Tr></span>
                    </div>
                    <p className="text-[13px] text-[#5E6461] mt-0.5">
                      <Tr>Short promotional reels highlighting architectural features and atmosphere for social media.</Tr>
                    </p>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-['Josefin_Sans',sans-serif] text-[17px] font-bold text-[#1f3734]">
                        <Tr>Masterplan &amp; Neighbourhood Animation</Tr>
                      </h4>
                      <span className="text-[15px] font-bold text-[#D96D47]"><Tr>Starting from €3,000</Tr></span>
                    </div>
                    <p className="text-[13px] text-[#5E6461] mt-0.5">
                      <Tr>Large-scale urban context, landscaping and drone imagery recreations (indicative budget €3,000–€10,000).</Tr>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =========================================================================
          LAYOUT 2: DOWNLOAD PDF — A4 PRINT LAYOUT
          Activated ONLY during print / PDF generation via @media print.
          Strictly 3 paginated A4 portrait pages (210mm x 297mm) with proper breaks.
         ========================================================================= */}
      <div className="print-only-layout print-only">
        {/* PAGE 1: COVER AND THE STUDIO BEHIND THE VISUALS */}
        <div className="ls-print-page-holder">
          <article className="ls-a4-page" aria-label={tr("Page 1: Cover and Studio Story")}>
            <header className="flex items-center justify-between mb-[7.5mm]">
              <div className="flex items-center gap-[3.5mm]">
                <img loading="lazy" decoding="async"
                  src={media("/assets/LS media-logo-02.png")}
                  onError={(e) => handleImgError(e, '/logo.svg')}
                  alt={tr("LS Media")}
                  className="h-[6.5mm] w-auto object-contain"
                />
                <div className="font-['Josefin_Sans'] text-[15pt] font-semibold tracking-wide text-[#263C38] leading-none">
                  <Tr>LS MEDIA</Tr><small className="block text-[5.5pt] font-bold tracking-[0.38em] text-[#476565] mt-[1.5mm]"><Tr>INNOVATIONS</Tr></small>
                </div>
              </div>
              <div className="text-[6.3pt] font-bold uppercase tracking-[0.13em] text-[#7a8782] text-right">
                <Tr>Real Estate / Architecture / Property Marketing</Tr>
              </div>
            </header>

            <div className="h-[2px] w-[25mm] bg-[#D96D47] mb-[5mm]" />

            <div className="mt-[4mm] mb-[5.5mm]">
              <h1 className="font-['Josefin_Sans'] text-[42pt] font-semibold leading-[1.04] text-[#263C38] mb-[3mm]">
                <Tr>Brochure</Tr>
              </h1>
              <p className="text-[11.5pt] text-[#697772] max-w-[155mm] leading-[1.4] font-medium">
                <Tr>Creative Visual Solutions for Real Estate, Architecture &amp; Property Developments.</Tr>
              </p>
            </div>

            <img loading="lazy" decoding="async"
              className="w-full h-[105mm] object-cover rounded-[2.5mm] shadow-xs"
              src={media("/assets/Cover photo.png")}
              onError={(e) => handleImgError(e, media('/assets/landing-hero-cover.jpg'))}
              alt={tr("Contemporary Mediterranean luxury residence and pool by LS Media")}
            />

            <section className="mt-[8mm] space-y-[3mm]">
              <h2 className="font-['Josefin_Sans'] text-[19.5pt] font-semibold text-[#263C38] leading-tight">
                <Tr>The Studio Behind the Visuals</Tr>
              </h2>
              <p className="text-[9.05pt] text-[#5d6c67] leading-[1.54]">
                <Tr>Our story began in Vietnam in 2019, with a background in interior design and construction. What started
                as a small, dedicated team grew into a specialized visual production studio serving developers, architects
                and marketing agencies in Spain, the Netherlands and Belgium.</Tr>
              </p>
              <p className="text-[9.05pt] text-[#5d6c67] leading-[1.54]">
                <Tr>In 2025, we established LS Media Innovations SL in Alicante, Spain. Today, our European client direction
                team and our Vietnam production hub work together under the same ownership.</Tr>
              </p>
              <p className="font-bold text-[#263C38] text-[9pt]">
                <Tr>One team. From the first brief to the final image.</Tr>
              </p>
            </section>

            <footer className="mt-auto pt-[4mm] border-t border-[#DAD7CF] grid grid-cols-3 gap-[3mm]">
              <div className="flex items-center gap-[2mm] border-r border-[#DAD7CF] pr-[2mm]">
                <span className="text-[#D96D47] text-[16pt]">⌂</span>
                <span className="text-[6.4pt] font-bold uppercase tracking-wider text-[#263C38] leading-tight">
                  <Tr>Interior &amp; exterior</Tr><br /><Tr>visualisation</Tr>
                </span>
              </div>
              <div className="flex items-center gap-[2mm] border-r border-[#DAD7CF] pr-[2mm]">
                <span className="text-[#D96D47] text-[16pt]">◉</span>
                <span className="text-[6.4pt] font-bold uppercase tracking-wider text-[#263C38] leading-tight">
                  <Tr>Property marketing</Tr><br /><Tr>&amp; editing</Tr>
                </span>
              </div>
              <div className="flex items-center gap-[2mm]">
                <span className="text-[#D96D47] text-[16pt]">◇</span>
                <span className="text-[6.4pt] font-bold uppercase tracking-wider text-[#263C38] leading-tight">
                  <Tr>Tailored to your</Tr><br /><Tr>project scale</Tr>
                </span>
              </div>
            </footer>

            <div className="mt-auto pt-[2mm] border-t border-[#DAD7CF] flex justify-between text-[#8b9791] text-[6.4pt]">
              <span><Tr>LS Media Innovations · Architectural Visuals Catalogue</Tr></span>
              <span>01 / 03</span>
            </div>
          </article>
        </div>

        {/* PAGE 2: 3D ARCHITECTURAL VISUALISATION */}
        <div className="ls-print-page-holder">
          <article className="ls-a4-page" aria-label={tr("Page 2: 3D Architectural Visualisation")}>
            <header className="flex items-center justify-between mb-[7.5mm]">
              <div className="flex items-center gap-[3.5mm]">
                <img loading="lazy" decoding="async"
                  src={media("/assets/LS media-logo-02.png")}
                  onError={(e) => handleImgError(e, '/logo.svg')}
                  alt={tr("LS Media")}
                  className="h-[6.5mm] w-auto object-contain"
                />
                <div className="font-['Josefin_Sans'] text-[15pt] font-semibold tracking-wide text-[#263C38] leading-none">
                  <Tr>LS MEDIA</Tr><small className="block text-[5.5pt] font-bold tracking-[0.38em] text-[#476565] mt-[1.5mm]"><Tr>INNOVATIONS</Tr></small>
                </div>
              </div>
              <div className="text-[6.3pt] font-bold uppercase tracking-[0.13em] text-[#7a8782] text-right">
                <Tr>Visualise / Present / Sell</Tr>
              </div>
            </header>

            <section className="border-t-2 border-[#D96D47] pt-[3.8mm] mb-[4mm]">
              <h2 className="font-['Josefin_Sans'] text-[23pt] font-semibold text-[#263C38] leading-tight">
                <Tr>3D Architectural Visualisation</Tr>
              </h2>
              <p className="text-[9.1pt] text-[#697772] mt-[1.5mm]">
                <Tr>High-resolution interior and exterior visuals, created to showcase every detail of your property.</Tr>
              </p>
            </section>

            {/* 01. Interior Rendering */}
            <section>
              <div className="flex items-baseline gap-[3mm] mb-[2mm]">
                <span className="text-[11pt] font-bold text-[#D96D47]">01</span>
                <h3 className="font-['Josefin_Sans'] text-[15.5pt] font-semibold text-[#263C38]">
                  <Tr>Interior Rendering</Tr>
                </h3>
              </div>
              <p className="text-[8.5pt] text-[#697772] mb-[2.5mm]">
                <Tr>Interior renders and bespoke styling created from your drawings, photos or curated moodboard.</Tr>
              </p>

              <div className="grid grid-cols-2 gap-[5mm]">
                <div>
                  <img loading="lazy" decoding="async"
                    src={media("/assets/Interior design.png")}
                    onError={(e) => handleImgError(e, media('/assets/3D Rendering.jpg'))}
                    alt={tr("Standard Interior Styles")}
                    className="w-full h-[49mm] object-cover rounded-[2mm]"
                  />
                  <div className="flex justify-between items-baseline mt-[2mm]">
                    <b className="text-[8.3pt] text-[#263C38]"><Tr>3D Interior Render *</Tr></b>
                    <span className="font-['Josefin_Sans'] font-bold text-[8.1pt] text-[#D96D47]"><Tr>€44.95 / image</Tr></span>
                  </div>
                  <p className="text-[7.7pt] text-[#697772] mt-[1mm] leading-tight">
                    <Tr>Choose from our curated style library (Scandinavian, Japandi, Warm Minimalist, Coastal), or share reference images.</Tr>
                  </p>
                </div>

                <div>
                  <img loading="lazy" decoding="async"
                    src={media("/assets/3D Rendering.jpg")}
                    onError={(e) => handleImgError(e, media('/assets/Slide 01_03.jpg'))}
                    alt={tr("3D Interior Render — Custom Styling")}
                    className="w-full h-[49mm] object-cover rounded-[2mm]"
                  />
                  <div className="flex justify-between items-baseline mt-[2mm]">
                    <b className="text-[8.3pt] text-[#263C38]"><Tr>3D Interior Render — Custom Styling *</Tr></b>
                    <span className="font-['Josefin_Sans'] font-bold text-[8.1pt] text-[#D96D47]"><Tr>€75 / image</Tr></span>
                  </div>
                  <p className="text-[7.7pt] text-[#697772] mt-[1mm] leading-tight">
                    <Tr>High-end interior renders with bespoke furniture selections and luxury styling — Hotel Chic, Mid-Century and Bespoke.</Tr>
                  </p>
                </div>
              </div>

              <div className="mt-[3mm] mb-[4mm] py-[2.5mm] px-[3mm] bg-[#F3EFEA] rounded-[2mm] text-center text-[7.5pt] font-medium text-[#50645e]">
                <strong className="text-[#D96D47]"><Tr>*: Volume Discounts:</Tr></strong> <Tr>Up to 10% volume discount for monthly orders starting from 6 renders.</Tr>
              </div>
            </section>

            {/* 02. Exterior Rendering & Spatial Views */}
            <section className="border-t border-[#DAD7CF] pt-[4mm] mt-[3.5mm]">
              <div className="flex items-baseline gap-[3mm] mb-[2mm]">
                <span className="text-[11pt] font-bold text-[#D96D47]">02</span>
                <h3 className="font-['Josefin_Sans'] text-[15.5pt] font-semibold text-[#263C38]">
                  <Tr>Exterior Rendering &amp; Spatial Views</Tr>
                </h3>
              </div>
              <p className="text-[8.5pt] text-[#697772] mb-[2.5mm]">
                <Tr>Exterior views of houses, villas, apartment complexes, commercial developments and outdoor living spaces.</Tr>
              </p>

              <div className="grid grid-cols-2 gap-[5mm]">
                <div>
                  <img loading="lazy" decoding="async"
                    src={media("/assets/Architectural animation Video_.jpg")}
                    onError={(e) => handleImgError(e, media('/assets/landing-hero-cover.jpg'))}
                    alt={tr("3D Exterior Render — Houses & Villas")}
                    className="w-full h-[37mm] object-cover rounded-[2mm]"
                  />
                  <div className="flex justify-between items-baseline mt-[1.8mm]">
                    <b className="text-[8.3pt] text-[#263C38]"><Tr>3D Exterior Render — Houses &amp; Villas *</Tr></b>
                    <span className="font-['Josefin_Sans'] font-bold text-[8.1pt] text-[#D96D47]"><Tr>€85 / image</Tr></span>
                  </div>
                  <p className="text-[7.7pt] text-[#697772] mt-[1mm] leading-tight">
                    <Tr>Exterior views of houses and villas, including landscaping and immediate surroundings.</Tr>
                  </p>
                </div>

                <div>
                  <img loading="lazy" decoding="async"
                    src={media("/assets/landing-hero-cover.jpg")}
                    onError={(e) => handleImgError(e, media('/assets/Cover photo.png'))}
                    alt={tr("Garden & Terrace Render")}
                    className="w-full h-[37mm] object-cover rounded-[2mm]"
                  />
                  <div className="flex justify-between items-baseline mt-[1.8mm]">
                    <b className="text-[8.3pt] text-[#263C38]"><Tr>Garden &amp; Terrace Render</Tr></b>
                    <span className="font-['Josefin_Sans'] font-bold text-[8.1pt] text-[#D96D47]"><Tr>€55 / image</Tr></span>
                  </div>
                  <p className="text-[7.7pt] text-[#697772] mt-[1mm] leading-tight">
                    <Tr>Private gardens, terraces, patios, swimming pools, balconies and outdoor entertaining areas.</Tr>
                  </p>
                </div>
              </div>

              {/* Apartment & Commercial Buildings */}
              <div className="mt-[3mm]">
                <img loading="lazy" decoding="async"
                  src={media("/assets/Cover.png")}
                  onError={(e) => handleImgError(e, media('/assets/Cover photo.png'))}
                  alt={tr("3D Exterior Render — Apartment & Commercial Buildings")}
                  className="w-full h-[40mm] object-cover rounded-[2mm]"
                />
                <div className="flex justify-between items-baseline mt-[1.8mm]">
                  <b className="text-[8.3pt] text-[#263C38]"><Tr>3D Exterior Render — Apartment &amp; Commercial Buildings</Tr></b>
                  <span className="font-['Josefin_Sans'] font-bold text-[8.1pt] text-[#D96D47]"><Tr>€95 / image</Tr></span>
                </div>
                <p className="text-[7.7pt] text-[#697772] mt-[1mm] leading-tight">
                  <Tr>Exterior views of apartment complexes, offices and commercial developments.</Tr> <span className="text-[#D96D47] font-semibold"><Tr>Price applies to orders of 4 or more visuals of the same building.</Tr></span>
                </p>
              </div>

              {/* Spatial Plans */}
              <div className="mt-[2.5mm] pt-[2mm] border-t border-[#DAD7CF] flex justify-between items-baseline text-[7.8pt]">
                <div>
                  <b className="text-[#263C38]"><Tr>Furnished 3D Floor Plan:</Tr></b>{' '}
                  <span className="text-[#697772]"><Tr>Top-down or isometric 3D view (standard apartment under 120 m²).</Tr></span>
                </div>
                <span className="font-['Josefin_Sans'] font-bold text-[#D96D47]"><Tr>€60 / floor plan</Tr></span>
              </div>
              <div className="mt-[1mm] flex justify-between items-baseline text-[7.8pt]">
                <div>
                  <b className="text-[#263C38]"><Tr>360° Interior Render:</Tr></b>{' '}
                  <span className="text-[#697772]"><Tr>A 360° view that lets you look around the room.</Tr></span>
                </div>
                <span className="font-['Josefin_Sans'] font-bold text-[#D96D47]"><Tr>€55 / panorama</Tr></span>
              </div>
              <div className="mt-[1mm] flex justify-between items-baseline text-[7.8pt]">
                <div>
                  <b className="text-[#263C38]"><Tr>Bird’s-eye Render:</Tr></b>{' '}
                  <span className="text-[#697772]"><Tr>Aerial overview showing buildings, site layout and context.</Tr></span>
                </div>
                <span className="font-['Josefin_Sans'] font-bold text-[#D96D47]"><Tr>Quoted per project</Tr></span>
              </div>
            </section>

            <div className="mt-auto pt-[2mm] border-t border-[#DAD7CF] flex justify-between text-[#8b9791] text-[6.4pt]">
              <span><Tr>LS Media Innovations · Architectural Visuals Catalogue</Tr></span>
              <span>02 / 03</span>
            </div>
          </article>
        </div>

        {/* PAGE 3: SUPPORTING SERVICES */}
        <div className="ls-print-page-holder">
          <article className="ls-a4-page" aria-label={tr("Page 3: Supporting Services")}>
            <header className="flex items-center justify-between mb-[7.5mm]">
              <div className="flex items-center gap-[3.5mm]">
                <img loading="lazy" decoding="async"
                  src={media("/assets/LS media-logo-02.png")}
                  onError={(e) => handleImgError(e, '/logo.svg')}
                  alt={tr("LS Media")}
                  className="h-[6.5mm] w-auto object-contain"
                />
                <div className="font-['Josefin_Sans'] text-[15pt] font-semibold tracking-wide text-[#263C38] leading-none">
                  <Tr>LS MEDIA</Tr><small className="block text-[5.5pt] font-bold tracking-[0.38em] text-[#476565] mt-[1.5mm]"><Tr>INNOVATIONS</Tr></small>
                </div>
              </div>
              <div className="text-[6.3pt] font-bold uppercase tracking-[0.13em] text-[#7a8782] text-right">
                <Tr>Create / Enhance / Bring to Life</Tr>
              </div>
            </header>

            <section className="border-t-2 border-[#D96D47] pt-[3.8mm] mb-[4mm]">
              <h2 className="font-['Josefin_Sans'] text-[22.5pt] font-semibold text-[#263C38] leading-tight">
                <Tr>Supporting Services</Tr>
              </h2>
              <p className="text-[9pt] text-[#697772] mt-[1.4mm]">
                <Tr>A complete range of visual content to market, present and enhance every property launch.</Tr>
              </p>
            </section>

            {/* 01. Property Marketing & Editing */}
            <section>
              <div className="flex items-baseline gap-[3mm] mb-[2.5mm]">
                <span className="text-[11pt] font-bold text-[#D96D47]">01</span>
                <h3 className="font-['Josefin_Sans'] text-[14.8pt] font-semibold text-[#263C38]">
                  <Tr>Property Marketing &amp; Editing</Tr>
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-[3.5mm]">
                <div>
                  <img loading="lazy" decoding="async"
                    src={media("/assets/Photo video editing.jpg")}
                    onError={(e) => handleImgError(e, media('/assets/photo-03-after-web.jpg'))}
                    alt={tr("Photo Editing")}
                    className="w-full h-[38mm] object-cover rounded-[2mm]"
                  />
                  <b className="block text-[8.6pt] text-[#263C38] mt-[1.8mm]"><Tr>Real Estate &amp; 360° Photo Editing</Tr></b>
                  <p className="text-[7.3pt] text-[#697772] mt-[1.2mm] leading-tight">
                    <Tr>Clean, balanced property photos with corrected lighting, window pulls, sky replacement and color grading.</Tr>
                  </p>
                  <span className="font-['Josefin_Sans'] font-bold text-[8pt] text-[#D96D47] block mt-[1mm]"><Tr>From €1.60 / photo</Tr></span>
                </div>

                <div>
                  <img loading="lazy" decoding="async"
                    src={media("/assets/Photo video graphy_.png")}
                    onError={(e) => handleImgError(e, media('/assets/Photo video editing.jpg'))}
                    alt={tr("Video Editing")}
                    className="w-full h-[38mm] object-cover rounded-[2mm]"
                  />
                  <b className="block text-[8.6pt] text-[#263C38] mt-[1.8mm]"><Tr>Property Video &amp; Social Reels</Tr></b>
                  <p className="text-[7.3pt] text-[#697772] mt-[1.2mm] leading-tight">
                    <Tr>Raw footage edited into cinematic 16:9 property films or vertical 9:16 social reels with stabilization and music.</Tr>
                  </p>
                  <span className="font-['Josefin_Sans'] font-bold text-[8pt] text-[#D96D47] block mt-[1mm]"><Tr>Project quotation</Tr></span>
                </div>

                <div>
                  <img loading="lazy" decoding="async"
                    src={media("/assets/slide 02 after.jpg")}
                    onError={(e) => handleImgError(e, media('/assets/slide-02-after.jpg'))}
                    alt={tr("Virtual Staging")}
                    className="w-full h-[38mm] object-cover rounded-[2mm]"
                  />
                  <b className="block text-[8.6pt] text-[#263C38] mt-[1.8mm]"><Tr>Virtual Staging &amp; Renovation</Tr></b>
                  <p className="text-[7.3pt] text-[#697772] mt-[1.2mm] leading-tight">
                    <Tr>Realistic digital furnishing and finishes for empty or outdated properties. Inspires potential buyers.</Tr>
                  </p>
                  <span className="font-['Josefin_Sans'] font-bold text-[8pt] text-[#D96D47] block mt-[1mm]"><Tr>From €39.95 / space</Tr></span>
                </div>
              </div>
            </section>

            {/* 02. AI-Generated Renders & Motion */}
            <section className="mt-[4mm] pt-[4mm] border-t border-[#DAD7CF]">
              <div className="flex items-baseline gap-[3mm] mb-[2.5mm]">
                <span className="text-[11pt] font-bold text-[#D96D47]">02</span>
                <h3 className="font-['Josefin_Sans'] text-[14.8pt] font-semibold text-[#263C38]">
                  <Tr>AI-Generated Renders &amp; Motion</Tr>
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-[4mm]">
                <div>
                  <div className="flex justify-between items-baseline">
                    <b className="text-[8.3pt] text-[#263C38]"><Tr>AI Interior Visual</Tr></b>
                    <span className="font-['Josefin_Sans'] font-bold text-[8.1pt] text-[#D96D47]"><Tr>€9.95 / image</Tr></span>
                  </div>
                  <p className="text-[7.6pt] text-[#697772] mt-[0.8mm] leading-tight">
                    <Tr>Fast, flexible AI visuals verified by our 3D team for proportions, furniture scale and layout.</Tr>
                  </p>
                  <img loading="lazy" decoding="async"
                    src={media("/assets/Slide 01_03.jpg")}
                    onError={(e) => handleImgError(e, media('/assets/Interior design.png'))}
                    alt={tr("AI Interior Visual")}
                    className="w-full h-[31mm] object-cover rounded-[2mm] mt-[1.8mm]"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-baseline">
                    <b className="text-[8.3pt] text-[#263C38]"><Tr>AI Motion Clip (Add-on)</Tr></b>
                    <span className="font-['Josefin_Sans'] font-bold text-[8.1pt] text-[#D96D47]"><Tr>€10 / clip</Tr></span>
                  </div>
                  <p className="text-[7.6pt] text-[#697772] mt-[0.8mm] leading-tight">
                    <Tr>Add movement and camera drift to an existing 3D still render. Perfect for social media &amp; reels.</Tr>
                  </p>
                  <img loading="lazy" decoding="async"
                    src={media("/assets/Cover photo.png")}
                    onError={(e) => handleImgError(e, media('/assets/landing-hero-cover.jpg'))}
                    alt={tr("AI Motion Clip")}
                    className="w-full h-[31mm] object-cover rounded-[2mm] mt-[1.8mm]"
                  />
                </div>
              </div>
            </section>

            {/* 03. Architectural Animation Video */}
            <section className="mt-[4mm] pt-[4mm] border-t border-[#DAD7CF]">
              <div className="flex items-baseline gap-[3mm] mb-[2mm]">
                <span className="text-[11pt] font-bold text-[#D96D47]">03</span>
                <h3 className="font-['Josefin_Sans'] text-[14.8pt] font-semibold text-[#263C38]">
                  <Tr>Architectural Animation Video</Tr>
                </h3>
              </div>
              <div className="grid grid-cols-12 gap-[3mm] items-center">
                <div className="col-span-6">
                  <div className="relative">
                    <img loading="lazy" decoding="async"
                      src={media("/assets/Architectural animation Video_.jpg")}
                      onError={(e) => handleImgError(e, media('/assets/Cover.png'))}
                      alt={tr("Architectural animation video")}
                      className="w-full h-[37mm] object-cover rounded-[2mm]"
                    />
                  </div>
                </div>
                <div className="col-span-6 space-y-[1.2mm] text-[7.8pt] text-[#263C38] leading-tight">
                  <div>
                    <strong className="font-['Josefin_Sans'] text-[8.6pt] block text-[#263C38]">
                      <Tr>Full Visualisation Film (90–120s · 4K):</Tr>
                    </strong>{' '}
                    <span className="text-[#D96D47] font-bold"><Tr>€800–€2,000 / project</Tr></span>
                  </div>
                  <div>
                    <strong className="font-['Josefin_Sans'] text-[8.6pt] block text-[#263C38]">
                      <Tr>AI Promotional Video (45–60s · 2K / Reels):</Tr>
                    </strong>{' '}
                    <span className="text-[#D96D47] font-bold"><Tr>Starting from €150 / video</Tr></span>
                  </div>
                  <div>
                    <strong className="font-['Josefin_Sans'] text-[8.6pt] block text-[#263C38]">
                      <Tr>Masterplan &amp; Neighbourhood Animation:</Tr>
                    </strong>{' '}
                    <span className="text-[#D96D47] font-bold"><Tr>Starting from €3,000 / project</Tr></span>
                  </div>
                  <div className="pt-[1mm] text-[7pt] text-[#697772] border-t border-[#DAD7CF]">
                    <Tr>Watch samples online:</Tr> <strong><Tr>youtube.com/@lsmedia</Tr></strong> · <strong><Tr>www.lsmedia.pro</Tr></strong>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer CTA */}
            <footer className="mt-auto pt-[4mm] border-t border-[#DAD7CF] grid grid-cols-12 gap-[4mm] items-center">
              <div className="col-span-7">
                <h3 className="font-['Josefin_Sans'] text-[16.5pt] font-semibold text-[#263C38]">
                  <Tr>Let’s Bring Your Next Project to Life.</Tr>
                </h3>
                <p className="text-[7.9pt] text-[#697772] mt-[0.8mm]">
                  <Tr>Tell us about your project and we’ll help choose the right visual package.</Tr>
                </p>
              </div>
              <address className="col-span-5 text-right text-[7.9pt] not-italic text-[#4f5f59] leading-[1.45]">
                <Tr>hello@lsmedia.pro · +34 965 021 234</Tr><br />
                <Tr>LS Media Innovations SL · Spain / Vietnam</Tr><br />
                <strong><Tr>www.lsmedia.pro</Tr></strong>
              </address>
            </footer>

            <div className="mt-auto pt-[2mm] border-t border-[#DAD7CF] flex justify-between text-[#8b9791] text-[6.4pt]">
              <span><Tr>LS Media Innovations · Architectural Visuals Catalogue</Tr></span>
              <span>03 / 03</span>
            </div>
          </article>
        </div>
      </div>

      {/* =========================================================================
          INTERACTIVE VIDEO PREVIEW MODAL (ON SCREEN ONLY)
         ========================================================================= */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm no-print">
          <div className="relative w-full max-w-3xl bg-[#1E2625] rounded-[12px] overflow-hidden border border-[#3E4A48] shadow-2xl space-y-3 p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-[#3E4A48] pb-3 text-white">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#D96D47]" />
                <h3 className="font-['Josefin_Sans'] text-[18px] font-bold">
                  <Tr>Architectural Animation &amp; Launch Film Preview</Tr>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="p-1 rounded text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title={tr("Close video")}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video rounded-[8px] overflow-hidden bg-black shadow-inner">
              <video
                src={media("/assets/ls-media-hero.mp4")}
                poster={media("/assets/Architectural animation Video_.jpg")}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-white/80 text-[12.5px] pt-1">
              <span><Tr>Full 4K walkthroughs and tailored vertical social edits available for all property launches.</Tr></span>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white text-[12px] font-semibold transition-colors"
                >
                  <span><Tr>Watch on YouTube</Tr></span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setIsVideoModalOpen(false);
                    openQuoteModal(
                      'Architectural Animation Video',
                      'Hello, I watched your video preview and would like to inquire about animation production.'
                    );
                  }}
                  className="px-3.5 py-1.5 rounded-[6px] bg-[#D96D47] hover:bg-[#C45A36] text-white text-[12px] font-semibold transition-colors cursor-pointer shadow-xs"
                >
                  <Tr>Request Animation Quote</Tr>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
