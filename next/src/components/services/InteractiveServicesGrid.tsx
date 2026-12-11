'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import { media } from '../../lib/media';
import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  Compass,
  Building2,
  Home,
  ChevronRight,
  Eye,
  Info,
} from 'lucide-react';
import { TourLoader } from '../tour/TourLoader';

interface ServiceCard {
  id: string;
  number: string;
  name: string;
  image: string;
  fallbackImages?: string[];
  bullets: string[];
}

const SERVICES_DATA: ServiceCard[] = [
  {
    id: '3d-interior',
    number: '01',
    name: 'Interior Rendering',
    image: media('/assets/Interior Rendering.jpg'),
    fallbackImages: [
      media('/assets/Interior-Rendering.jpg'),
      media('/assets/interior-rendering.jpg'),
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
    ],
    bullets: [
      'Choose from our curated interior styles or use our portfolio as a design reference.',
      'Professionally modelled and rendered by our 3D artists, following your drawings for accurate scale and proportions.',
      'Two revision rounds included within the agreed scope for standard renders.',
    ],
  },
  {
    id: '3d-exterior',
    number: '02',
    name: 'Exterior Rendering',
    image: media('/assets/Exterior Rendering.png'),
    fallbackImages: [
      media('/assets/Exterior-Rendering.png'),
      media('/assets/exterior-rendering.png'),
      media('/assets/Exterior Rendering.jpg'),
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    ],
    bullets: [
      'Photorealistic architectural visuals for private homes, commercial buildings and property developments.',
      'Choose from daytime, golden-hour, sunset, dusk or illuminated night-time settings.',
      'Basic landscaping and illustrative surroundings help bring each project to life.',
    ],
  },
  {
    id: 'shoebox-render',
    number: '03',
    name: "3D Floor Plans & Bird’s-Eye Views",
    image: media('/assets/Shoebox Render (3D Floor Plan).jpg'),
    fallbackImages: [
      media('/assets/Shoebox-Render-(3D-Floor-Plan).jpg'),
      media('/assets/shoebox-render.jpg'),
      media('/assets/Floorplan.jpg'),
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85',
    ],
    bullets: [
      'Furnished 3D floor plans that make room layouts and spatial relationships easy to understand.',
      'Elevated views showing buildings, site layouts and their surroundings.',
      'Ideal for presenting individual properties and larger developments at a glance.',
    ],
  },
  {
    id: '360-virtual-tour',
    number: '04',
    name: '360° Renders & Virtual Tours',
    image: media('/virtual-tour/preview.jpg'),
    fallbackImages: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    ],
    bullets: [
      'Immersive panoramic views that let buyers explore a space from every angle.',
      'Connect multiple rooms through interactive navigation hotspots.',
      'Present properties online through desktop, mobile and compatible virtual-tour viewers.',
    ],
  },
];

const FallbackImage: React.FC<{
  src: string;
  fallbacks?: string[];
  alt: string;
  className?: string;
}> = ({ src, fallbacks = [], alt, className }) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [fallbackIndex, setFallbackIndex] = useState(0);

  const handleError = () => {
    if (fallbackIndex < fallbacks.length) {
      setCurrentSrc(fallbacks[fallbackIndex]);
      setFallbackIndex((prev) => prev + 1);
    }
  };

  return (
    <img decoding="async"
      src={currentSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
    />
  );
};

export const InteractiveServicesGrid: React.FC = () => {
  const { tr } = useLanguage();
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [windowWidth, setWindowWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  // Interior reference style active index
  const [selectedStyleIndex, setSelectedStyleIndex] = useState<number>(0);

  // Exterior product active index (0 = Houses & Villas, 1 = Garden & Terrace, 2 = Apartment & Commercial)
  const [selectedExteriorIndex, setSelectedExteriorIndex] = useState<number>(0);

  // 360 Virtual Tour Showcase active state
  const [isTourActive, setIsTourActive] = useState<boolean>(false);

  // Refs for smooth scroll
  const panelRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 2 columns on desktop/tablet (>=768px), 1 on mobile
  const cols = windowWidth >= 768 ? 2 : 1;

  const handleToggleService = (serviceId: string) => {
    if (activeServiceId === serviceId) {
      setActiveServiceId(null);
    } else {
      setActiveServiceId(serviceId);
      setTimeout(() => {
        const cardEl = cardRefs.current[serviceId];
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 60);
    }
  };

  const activeIndex = SERVICES_DATA.findIndex((s) => s.id === activeServiceId);
  const activeService = activeIndex >= 0 ? SERVICES_DATA[activeIndex] : null;

  const rowIndex = activeIndex >= 0 ? Math.floor(activeIndex / cols) : -1;
  const insertAfterIndex =
    activeIndex >= 0 ? Math.min((rowIndex + 1) * cols - 1, SERVICES_DATA.length - 1) : -1;
  const colIndex = activeIndex >= 0 ? activeIndex % cols : 0;

  // Calculate open tab center position aligned with active card
  const getTabCenter = () => {
    if (cols === 2) {
      return colIndex === 0 ? '25%' : '75%';
    }
    return '50%';
  };

  // Interior Styles Curated Library (Modern, Scandinavian, Coastal, Rustic, Industrial)
  const INTERIOR_STYLES = [
    {
      name: 'Modern',
      tagline: 'Clean lines, neutral palette & minimalist elegance',
      image: media('/assets/Interior Rendering.jpg'),
      fallback: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85',
    },
    {
      name: 'Scandinavian',
      tagline: 'Light oak, airy whites & natural daylight simulation',
      image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=85',
    },
    {
      name: 'Coastal',
      tagline: 'Sun-washed tones, natural textures & open Mediterranean breeze',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    },
    {
      name: 'Rustic',
      tagline: 'Exposed timber, stone accents & warm ambient lighting',
      image: 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef5?auto=format&fit=crop&w=1200&q=85',
    },
    {
      name: 'Industrial',
      tagline: 'Architectural steel, exposed brick & authentic textures',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    },
  ];

  // Exterior Product Types (Large example images)
  const EXTERIOR_PRODUCTS = [
    {
      id: 'houses-villas',
      title: '3D Exterior Render — Houses & Villas',
      shortTitle: 'Houses & Villas',
      price: '€85 / image',
      desc: 'Exterior views of houses and villas, including the immediate surroundings.',
      image: media('/assets/Exterior Rendering.png'),
      fallback: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
      note: null,
    },
    {
      id: 'garden-terrace',
      title: 'Garden & Terrace Render',
      shortTitle: 'Garden & Terrace',
      price: '€55 / image',
      desc: 'Views of gardens, terraces, patios, balconies and other outdoor spaces.',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85',
      note: null,
    },
    {
      id: 'apartment-commercial',
      title: '3D Exterior Render — Apartment & Commercial Buildings',
      shortTitle: 'Apartment & Commercial',
      price: '€95 / image',
      desc: 'Exterior views of apartment blocks, offices and commercial buildings.',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85',
      note: 'Price applies to orders of 4 or more visuals of the same building.',
    },
  ];

  // Additional Architectural Visuals (Compact list/grid)
  const ADDITIONAL_VISUALS = [
    {
      title: 'White / Clay Models',
      desc: 'Monochrome massing models focusing on pure geometry, spatial volume and solar study.',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Glass & Façade Studies',
      desc: 'Glazing reflections, atrium visibility and evening façade illumination.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Elevations & Sections',
      desc: 'True-scale architectural orthographic elevations and technical sections from blueprints.',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Site Topography & Context',
      desc: 'Surrounding street topography, adjacent developments, pathways and native landscaping.',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <div className="w-full font-sans">
      {/* Balanced 2 × 2 Grid on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
        {SERVICES_DATA.map((srv, idx) => {
          const isSelected = activeServiceId === srv.id;
          const isOtherSelected = activeServiceId !== null && !isSelected;

          return (
            <React.Fragment key={srv.id}>
              {/* Service Card */}
              <div
                ref={(el) => {
                  cardRefs.current[srv.id] = el;
                }}
                className={`group flex flex-col h-full rounded-[14px] border transition-all duration-300 overflow-hidden ${
                  isSelected
                    ? 'border-2 border-[#476565] bg-[#F7F5F1] shadow-md ring-1 ring-[#476565]/20'
                    : isOtherSelected
                    ? 'border-[#E4DED5] bg-white opacity-75 hover:opacity-100 hover:border-[#476565]/50'
                    : 'border-[#E4DED5] bg-white hover:border-[#476565]/60 shadow-2xs hover:shadow-xs'
                }`}
              >
                {/* Visual Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#253331]">
                  <FallbackImage
                    src={srv.image}
                    fallbacks={srv.fallbackImages}
                    alt={tr(srv.name as string)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  {/* Service Number Badge */}
                  <div className="absolute top-3.5 left-3.5 bg-black/60 backdrop-blur-xs text-white text-[12px] font-semibold tracking-wider font-['Josefin_Sans',sans-serif] px-2.5 py-1 rounded-[6px]">
                    <Tr>{srv.number}</Tr>
                  </div>

                  {/* Active Card Tab Indicator */}
                  {isSelected && (
                    <div className="absolute top-3.5 right-3.5 bg-[#476565] text-white text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D96D47]" />
                      <span><Tr>Tab Open</Tr></span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[24px] font-semibold text-[#1f3734] leading-[1.2] tracking-tight">
                      <Tr>{srv.name}</Tr>
                    </h3>

                    {/* Approved Concise Bullets */}
                    <ul className="space-y-3 mt-4 mb-6">
                      {srv.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-[14px] text-[#5E6461] leading-[1.55]"
                        >
                          <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5 stroke-[2.2]" />
                          <span><Tr>{bullet}</Tr></span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Anchored Footer: Tab Action Button */}
                  <div
                    className={`mt-auto pt-4 border-t flex items-center justify-between transition-colors ${
                      isSelected ? 'border-[#476565]/20' : 'border-[#E4DED5]'
                    }`}
                  >
                    <span className="text-[12.5px] font-medium text-[#7D8280]">
                      <Tr>{isSelected ? 'Viewing details' : 'Professional 3D visuals'}</Tr>
                    </span>

                    <button
                      type="button"
                      onClick={() => handleToggleService(srv.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] text-[13.5px] font-semibold transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-[#476565] text-white hover:bg-[#395252] shadow-2xs'
                          : 'bg-[#F7F5F1] text-[#476565] border border-[#476565]/30 hover:border-[#476565] hover:bg-[#476565]/10'
                      }`}
                    >
                      <span><Tr>{isSelected ? 'Close details' : 'View details'}</Tr></span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isSelected ? 'rotate-90' : 'group-hover:translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Expandable Panel inserted directly after the row */}
              {idx === insertAfterIndex && activeService && (
                <div
                  ref={panelRef}
                  className="col-span-1 md:col-span-2 w-full my-3 animate-in fade-in duration-300"
                >
                  <div className="relative rounded-[16px] border-2 border-[#476565]/60 bg-[#F7F5F1] p-6 sm:p-10 lg:p-12 shadow-sm transition-all duration-300">
                    {/* Visual Tab Dock Connector connecting smoothly with the active card above */}
                    <div
                      className="absolute -top-[14px] hidden md:flex items-center gap-2 px-5 py-1.5 rounded-t-[10px] bg-[#F7F5F1] border-t-2 border-x-2 border-[#476565]/60 text-[12px] font-bold text-[#1f3734] shadow-xs z-10 transition-all duration-300"
                      style={{
                        left: getTabCenter(),
                        transform: 'translateX(-50%)',
                      }}
                    >
                      <span className="w-2 h-2 rounded-full bg-[#D96D47]" />
                      <span className="font-['Josefin_Sans',sans-serif] tracking-wider uppercase text-[11px] text-[#476565]">
                        <Tr>Open Tab:</Tr> <Tr>{activeService.name}</Tr>
                      </span>
                    </div>

                    {/* Top Panel Bar: Title + Close Button */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DED5] pb-5 mb-8">
                      <div className="flex items-center gap-3">
                        <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#476565] text-white text-[12px] font-bold uppercase tracking-wider font-['Josefin_Sans',sans-serif]">
                          <Layers className="w-3.5 h-3.5" />
                          <span><Tr>Specifications</Tr></span>
                        </div>
                        <div>
                          <span className="text-[11.5px] uppercase tracking-wider font-semibold text-[#D96D47] block">
                            <Tr>Service Details &amp; Options</Tr>
                          </span>
                          <h3 className="font-['Josefin_Sans',sans-serif] text-[24px] sm:text-[30px] font-semibold text-[#1f3734] leading-[1.2]">
                            {activeService.id === '3d-interior' &&
                              'Interior Rendering — A Style for Every Space'}
                            {activeService.id === '3d-exterior' &&
                              'Exterior Rendering — From Homes to Developments'}
                            {activeService.id === 'shoebox-render' &&
                              '3D Floor Plans & Bird’s-Eye Views — See the Bigger Picture'}
                            {activeService.id === '360-virtual-tour' &&
                              '360° Renders & Virtual Tours — Explore Every Angle'}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveServiceId(null)}
                        aria-label={tr("Close expanded tab")}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] border border-[#E4DED5] bg-white hover:bg-[#FAF8F4] text-[#5E6461] hover:text-[#253331] text-[13px] font-semibold transition-colors cursor-pointer shadow-2xs"
                      >
                        <span><Tr>Close tab</Tr></span>
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* =========================================================================
                        PANEL 1: INTERIOR RENDERING
                        ========================================================================= */}
                    {activeService.id === '3d-interior' && (
                      <div className="space-y-10">
                        {/* Section Introduction */}
                        <p className="text-[15.5px] sm:text-[16.5px] text-[#5E6461] leading-[1.7] max-w-4xl">
                          <Tr>From curated interiors to fully customised designs, we create 3D visuals for residential, commercial and hospitality projects.</Tr>
                        </p>

                        {/* Approved Products 1 & 2 Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Product 1 — 3D Interior Render */}
                          <div className="bg-white rounded-[12px] p-6 border border-[#E4DED5] shadow-2xs space-y-3 flex flex-col justify-between">
                            <div>
                              <div className="flex items-baseline justify-between gap-2 border-b border-[#E4DED5] pb-3 mb-3">
                                <h4 className="font-['Josefin_Sans',sans-serif] text-[19px] sm:text-[20px] font-semibold text-[#1f3734]">
                                  <Tr>3D Interior Render</Tr>
                                </h4>
                                <span className="text-[16.5px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] shrink-0">
                                  <Tr>€44.95 / image</Tr>
                                </span>
                              </div>
                              <p className="text-[14px] text-[#5E6461] leading-[1.6]">
                                <Tr>Interior renders based on your floor plans or photos, styled using our curated design library.</Tr>
                              </p>
                            </div>
                            <div className="pt-2 text-[12.5px] text-[#476565] font-semibold flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4 text-[#476565]" />
                              <span><Tr>Standard Curated Styling</Tr></span>
                            </div>
                          </div>

                          {/* Product 2 — 3D Interior Render — Custom Styling */}
                          <div className="bg-white rounded-[12px] p-6 border border-[#E4DED5] shadow-2xs space-y-3 flex flex-col justify-between">
                            <div>
                              <div className="flex items-baseline justify-between gap-2 border-b border-[#E4DED5] pb-3 mb-3">
                                <h4 className="font-['Josefin_Sans',sans-serif] text-[19px] sm:text-[20px] font-semibold text-[#1f3734]">
                                  <Tr>3D Interior Render — Custom Styling</Tr>
                                </h4>
                                <span className="text-[16.5px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] shrink-0">
                                  <Tr>€75 / image</Tr>
                                </span>
                              </div>
                              <p className="text-[14px] text-[#5E6461] leading-[1.6]">
                                <Tr>Based on your layout, with your preferred style, furniture and materials for a more personalised result.</Tr>
                              </p>
                            </div>
                            <div className="pt-2 text-[12.5px] text-[#476565] font-semibold flex items-center gap-1.5">
                              <Sparkles className="w-4 h-4 text-[#D96D47]" />
                              <span><Tr>Bespoke &amp; Luxury Specifications</Tr></span>
                            </div>
                          </div>
                        </div>

                        {/* Curated Interior Style Library */}
                        <div className="space-y-4 pt-2">
                          <div className="space-y-1">
                            <h4 className="font-['Josefin_Sans',sans-serif] text-[20px] sm:text-[22px] font-semibold text-[#1f3734]">
                              <Tr>Curated Interior Style Library</Tr>
                            </h4>
                            <p className="text-[14.5px] text-[#5E6461] leading-[1.6]">
                              <Tr>Explore our collection of ready-to-use interior styles, from Modern and Scandinavian to Coastal, Rustic and Industrial.</Tr>
                            </p>
                          </div>

                          {/* Style Selector Tabs (Visual & Spacious) */}
                          <div className="flex flex-wrap gap-2.5 pt-1">
                            {INTERIOR_STYLES.map((style, sIdx) => (
                              <button
                                key={style.name}
                                type="button"
                                onClick={() => setSelectedStyleIndex(sIdx)}
                                className={`px-4 py-2 rounded-[8px] text-[13.5px] font-semibold transition-all cursor-pointer ${
                                  selectedStyleIndex === sIdx
                                    ? 'bg-[#476565] text-white shadow-2xs'
                                    : 'bg-white border border-[#E4DED5] text-[#253331] hover:border-[#476565]/60'
                                }`}
                              >
                                <Tr>{style.name}</Tr>
                              </button>
                            ))}
                          </div>

                          {/* Active Style Large Image Preview */}
                          <div className="rounded-[12px] overflow-hidden border border-[#E4DED5] bg-white shadow-xs">
                            <div className="relative aspect-[16/9] sm:aspect-[16/8.5] bg-[#253331] overflow-hidden">
                              <img loading="lazy" decoding="async"
                                src={INTERIOR_STYLES[selectedStyleIndex].image}
                                alt={tr(INTERIOR_STYLES[selectedStyleIndex].name as string)}
                                className="w-full h-full object-cover transition-all duration-500"
                              />
                              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-5 text-white flex items-center justify-between">
                                <div>
                                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#D96D47] block">
                                    <Tr>Curated Reference Style</Tr>
                                  </span>
                                  <h5 className="font-['Josefin_Sans',sans-serif] text-[20px] font-semibold">
                                    <Tr>{INTERIOR_STYLES[selectedStyleIndex].name}</Tr> <Tr>Style</Tr>
                                  </h5>
                                  <p className="text-[13px] text-white/80 mt-0.5">
                                    <Tr>{INTERIOR_STYLES[selectedStyleIndex].tagline}</Tr>
                                  </p>
                                </div>
                                <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-[12px] font-medium">
                                  <Tr>4K Ultra HD</Tr>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Production Specifications */}
                        <div className="border-t border-[#E4DED5] pt-6">
                          <span className="text-[12px] font-bold uppercase tracking-wider text-[#7D8280] block mb-3 font-['Josefin_Sans',sans-serif]">
                            <Tr>Production Specifications</Tr>
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="bg-white p-4 rounded-[10px] border border-[#E4DED5] space-y-1">
                              <span className="text-[11.5px] uppercase font-semibold text-[#5E6461] tracking-wider block">
                                <Tr>Standard Turnaround</Tr>
                              </span>
                              <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[#1f3734]">
                                <Clock className="w-4 h-4 text-[#D96D47]" />
                                <span><Tr>Typically 2–3 working days</Tr></span>
                              </div>
                            </div>

                            <div className="bg-white p-4 rounded-[10px] border border-[#E4DED5] space-y-1">
                              <span className="text-[11.5px] uppercase font-semibold text-[#5E6461] tracking-wider block">
                                <Tr>Resolution</Tr>
                              </span>
                              <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[#1f3734]">
                                <Layers className="w-4 h-4 text-[#476565]" />
                                <span><Tr>4K Ultra HD deliverable</Tr></span>
                              </div>
                            </div>

                            <div className="bg-white p-4 rounded-[10px] border border-[#E4DED5] space-y-1">
                              <span className="text-[11.5px] uppercase font-semibold text-[#5E6461] tracking-wider block">
                                <Tr>Production Method</Tr>
                              </span>
                              <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[#1f3734]">
                                <CheckCircle2 className="w-4 h-4 text-[#476565]" />
                                <span><Tr>Artist-modelled 3D visuals, not AI</Tr></span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* =========================================================================
                        PANEL 2: EXTERIOR RENDERING
                        ========================================================================= */}
                    {activeService.id === '3d-exterior' && (
                      <div className="space-y-10">
                        {/* Section Introduction */}
                        <p className="text-[15.5px] sm:text-[16.5px] text-[#5E6461] leading-[1.7] max-w-4xl">
                          <Tr>From individual villas to larger property developments, we create exterior visuals that highlight architecture, materials and outdoor spaces.</Tr>
                        </p>

                        {/* Three Products Selector & Showcase */}
                        <div className="space-y-5">
                          {/* Product Tabs */}
                          <div className="flex flex-wrap gap-2.5">
                            {EXTERIOR_PRODUCTS.map((prod, pIdx) => (
                              <button
                                key={prod.id}
                                type="button"
                                onClick={() => setSelectedExteriorIndex(pIdx)}
                                className={`px-4 py-2 rounded-[8px] text-[13.5px] font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                                  selectedExteriorIndex === pIdx
                                    ? 'bg-[#476565] text-white shadow-2xs'
                                    : 'bg-white border border-[#E4DED5] text-[#253331] hover:border-[#476565]/60'
                                }`}
                              >
                                <span><Tr>{prod.shortTitle}</Tr></span>
                                <span className={`text-[12px] font-bold ${selectedExteriorIndex === pIdx ? 'text-[#D96D47]' : 'text-[#D96D47]'}`}>
                                  ({prod.price.split('/')[0].trim()})
                                </span>
                              </button>
                            ))}
                          </div>

                          {/* Large Example Image & Details for Active Product */}
                          <div className="bg-white rounded-[14px] border border-[#E4DED5] p-6 sm:p-8 shadow-xs space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 border-b border-[#E4DED5] pb-4">
                              <h4 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[24px] font-semibold text-[#1f3734]">
                                <Tr>{EXTERIOR_PRODUCTS[selectedExteriorIndex].title}</Tr>
                              </h4>
                              <span className="text-[19px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] shrink-0">
                                <Tr>{EXTERIOR_PRODUCTS[selectedExteriorIndex].price}</Tr>
                              </span>
                            </div>

                            <p className="text-[15px] text-[#5E6461] leading-[1.6]">
                              <Tr>{EXTERIOR_PRODUCTS[selectedExteriorIndex].desc}</Tr>
                            </p>

                            {EXTERIOR_PRODUCTS[selectedExteriorIndex].note && (
                              <div className="inline-block text-[12.5px] font-semibold text-[#D96D47] bg-[#D96D47]/10 px-3 py-1 rounded-[6px]">
                                <Tr>{EXTERIOR_PRODUCTS[selectedExteriorIndex].note}</Tr>
                              </div>
                            )}

                            {/* Large High-Resolution Example Image */}
                            <div className="rounded-[10px] overflow-hidden aspect-[16/9] sm:aspect-[16/8] bg-[#253331] border border-[#E4DED5]">
                              <FallbackImage
                                src={EXTERIOR_PRODUCTS[selectedExteriorIndex].image}
                                fallbacks={[EXTERIOR_PRODUCTS[selectedExteriorIndex].fallback as string]}
                                alt={tr(EXTERIOR_PRODUCTS[selectedExteriorIndex].title as string)}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Additional Architectural Visuals */}
                        <div className="space-y-4 pt-2 border-t border-[#E4DED5]">
                          <div>
                            <h4 className="font-['Josefin_Sans',sans-serif] text-[20px] font-semibold text-[#1f3734]">
                              <Tr>Additional Architectural Visuals</Tr>
                            </h4>
                            <p className="text-[13.5px] text-[#5E6461] mt-0.5">
                              <Tr>Available on request, depending on project requirements.</Tr>
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {ADDITIONAL_VISUALS.map((vis) => (
                              <div
                                key={vis.title}
                                className="bg-white rounded-[10px] border border-[#E4DED5] overflow-hidden shadow-2xs group"
                              >
                                <div className="aspect-[16/10] bg-[#253331] overflow-hidden">
                                  <img decoding="async"
                                    src={vis.image}
                                    alt={tr(vis.title as string)}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    loading="lazy"
                                  />
                                </div>
                                <div className="p-3.5 space-y-1">
                                  <b className="font-['Josefin_Sans',sans-serif] text-[15px] text-[#1f3734] block">
                                    <Tr>{vis.title}</Tr>
                                  </b>
                                  <p className="text-[12.5px] text-[#5E6461] leading-[1.45]">
                                    <Tr>{vis.desc}</Tr>
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Surrounding Context Notice */}
                        <div className="p-5 rounded-[10px] bg-white border-l-4 border-[#476565] text-[14px] text-[#5E6461] leading-[1.65] shadow-2xs">
                          <strong className="text-[#1f3734] font-semibold"><Tr>Surrounding Context:</Tr></strong> <Tr>Standard renders include basic illustrative landscaping and surroundings. Accurate site reconstruction, survey-based terrain and detailed contextual modelling can be quoted separately.</Tr>
                        </div>
                      </div>
                    )}

                    {/* =========================================================================
                        PANEL 3: 3D FLOOR PLANS & BIRD'S-EYE VIEWS
                        ========================================================================= */}
                    {activeService.id === 'shoebox-render' && (
                      <div className="space-y-10">
                        {/* Section Introduction */}
                        <p className="text-[15.5px] sm:text-[16.5px] text-[#5E6461] leading-[1.7] max-w-4xl">
                          <Tr>Help buyers understand how a property is organised, from individual rooms to the overall development.</Tr>
                        </p>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                          {/* Product 1 — Furnished 3D Floor Plan */}
                          <div className="bg-white rounded-[14px] border border-[#E4DED5] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-5">
                            <div className="space-y-4">
                              <div className="flex items-baseline justify-between gap-2 border-b border-[#E4DED5] pb-3">
                                <h4 className="font-['Josefin_Sans',sans-serif] text-[20px] sm:text-[22px] font-semibold text-[#1f3734]">
                                  <Tr>Furnished 3D Floor Plan</Tr>
                                </h4>
                                <span className="text-[17.5px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] shrink-0">
                                  <Tr>€60 / floor plan</Tr>
                                </span>
                              </div>

                              <p className="text-[14.5px] text-[#5E6461] leading-[1.6]">
                                <Tr>A furnished, top-down view that makes the layout easy to understand.</Tr>
                              </p>

                              {/* Large Image */}
                              <div className="rounded-[10px] overflow-hidden aspect-[16/10] bg-[#253331] border border-[#E4DED5]">
                                <FallbackImage
                                  src={media("/assets/Shoebox Render (3D Floor Plan).jpg")}
                                  fallbacks={[media('/assets/Floorplan.jpg')]}
                                  alt={tr("Furnished 3D Floor Plan")}
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              {/* Key Details */}
                              <ul className="space-y-2.5 pt-1 text-[13.5px] text-[#5E6461]">
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Open-roof 3D view with furniture scaled to the layout.</Tr></span>
                                </li>
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Clear room divisions, entrances and circulation.</Tr></span>
                                </li>
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Optional dimensions and room labels.</Tr></span>
                                </li>
                              </ul>
                            </div>
                          </div>

                          {/* Product 2 — Bird’s-eye Render */}
                          <div className="bg-white rounded-[14px] border border-[#E4DED5] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-5">
                            <div className="space-y-4">
                              <div className="flex items-baseline justify-between gap-2 border-b border-[#E4DED5] pb-3">
                                <h4 className="font-['Josefin_Sans',sans-serif] text-[20px] sm:text-[22px] font-semibold text-[#1f3734]">
                                  <Tr>Bird’s-eye Render</Tr>
                                </h4>
                                <span className="text-[16px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] shrink-0">
                                  <Tr>Quoted per project</Tr>
                                </span>
                              </div>

                              <p className="text-[14.5px] text-[#5E6461] leading-[1.6]">
                                <Tr>An elevated view of the building, site layout and surrounding area.</Tr>
                              </p>

                              {/* Large Image */}
                              <div className="rounded-[10px] overflow-hidden aspect-[16/10] bg-[#253331] border border-[#E4DED5]">
                                <img decoding="async"
                                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85"
                                  alt={tr("Bird's-Eye Render")}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                              </div>

                              {/* Key Details */}
                              <ul className="space-y-2.5 pt-1 text-[13.5px] text-[#5E6461]">
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Buildings and overall site arrangement.</Tr></span>
                                </li>
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Access roads, parking and outdoor spaces.</Tr></span>
                                </li>
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Landscaping and surrounding context.</Tr></span>
                                </li>
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Suitable for residential developments and larger sites.</Tr></span>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* =========================================================================
                        PANEL 4: 360° RENDERS & VIRTUAL TOURS
                        ========================================================================= */}
                    {activeService.id === '360-virtual-tour' && (
                      <div className="space-y-10">
                        {/* Section Introduction */}
                        <p className="text-[15.5px] sm:text-[16.5px] text-[#5E6461] leading-[1.7] max-w-4xl">
                          <Tr>Let buyers experience a property at their own pace, even before construction is complete.</Tr>
                        </p>

                        {/* Product 1 — 360° Interior Render Card */}
                        <div className="bg-white rounded-[12px] p-6 border border-[#E4DED5] shadow-2xs">
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#E4DED5] pb-3 mb-3">
                            <h4 className="font-['Josefin_Sans',sans-serif] text-[20px] font-semibold text-[#1f3734]">
                              <Tr>Product 1 — 360° Interior Render</Tr>
                            </h4>
                            <span className="text-[17.5px] font-bold text-[#D96D47] font-['Josefin_Sans',sans-serif] shrink-0">
                              <Tr>€55 / panorama</Tr>
                            </span>
                          </div>
                          <p className="text-[14.5px] text-[#5E6461] leading-[1.6]">
                            <Tr>A high-resolution 360° view that lets viewers look around an interior space.</Tr>
                          </p>
                        </div>

                        {/* Interactive Virtual Tours & Features */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                          <div className="lg:col-span-5 space-y-5">
                            <div>
                              <h4 className="font-['Josefin_Sans',sans-serif] text-[20px] font-semibold text-[#1f3734]">
                                <Tr>Interactive Virtual Tours</Tr>
                              </h4>
                              <p className="text-[14px] text-[#5E6461] mt-1 leading-[1.6]">
                                <Tr>Connect multiple panoramas to create a guided, room-to-room experience.</Tr>
                              </p>
                            </div>

                            {/* Available Features */}
                            <div className="space-y-2">
                              <span className="text-[12px] font-bold uppercase tracking-wider text-[#7D8280] block font-['Josefin_Sans',sans-serif]">
                                <Tr>Available Features</Tr>
                              </span>
                              <ul className="space-y-2.5 text-[13.5px] text-[#5E6461]">
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Navigation hotspots between connected spaces.</Tr></span>
                                </li>
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Floor-plan minimap for easier orientation.</Tr></span>
                                </li>
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>High-resolution panorama output, including 8K where supported and specified.</Tr></span>
                                </li>
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Responsive viewing across supported devices.</Tr></span>
                                </li>
                                <li className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-[#476565] shrink-0 mt-0.5" />
                                  <span><Tr>Website embedding and sharing options, subject to platform compatibility.</Tr></span>
                                </li>
                              </ul>
                            </div>

                            {/* Commercial Note */}
                            <div className="p-3.5 rounded-[8px] bg-white border border-[#E4DED5] text-[12.5px] text-[#5E6461] leading-[1.5]">
                              <strong className="text-[#1f3734]"><Tr>Commercial note:</Tr></strong> <Tr>Interactive tour setup and additional features are quoted according to project scope.</Tr>
                            </div>

                            {/* CTA Button: Launch 360° Virtual Tour Showcase */}
                            <div className="pt-2">
                              <button
                                type="button"
                                onClick={() => setIsTourActive(!isTourActive)}
                                className="inline-flex items-center gap-2 px-5 py-3 bg-[#476565] hover:bg-[#395252] text-white text-[14px] font-semibold rounded-[8px] transition-all cursor-pointer shadow-xs"
                              >
                                <Compass className="w-4 h-4 text-[#D96D47]" />
                                <span>
                                  <Tr>{isTourActive
                                    ? 'Close Virtual Tour Showcase'
                                    : 'Launch 360° Virtual Tour Showcase'}</Tr>
                                </span>
                              </button>
                            </div>
                          </div>

                          {/* Tour Visual Showcase (Interactive or Click to Preview) */}
                          <div className="lg:col-span-7 space-y-3">
                            {isTourActive ? (
                              <div className="rounded-[12px] overflow-hidden border-2 border-[#476565] shadow-md">
                                <TourLoader />
                              </div>
                            ) : (
                              <div
                                onClick={() => setIsTourActive(true)}
                                className="group relative rounded-[12px] overflow-hidden border border-[#E4DED5] aspect-[16/10] bg-[#253331] cursor-pointer"
                              >
                                <img loading="lazy" decoding="async"
                                  src={media("/virtual-tour/preview.jpg")}
                                  alt={tr("360 Tour Preview")}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-3 text-white">
                                  <div className="w-14 h-14 rounded-full bg-white/90 text-[#1f3734] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#476565] group-hover:text-white transition-all">
                                    <Compass className="w-7 h-7 text-[#D96D47] group-hover:text-white" />
                                  </div>
                                  <span className="text-[14.5px] font-semibold">
                                    <Tr>Click to launch live interactive 360° tour</Tr>
                                  </span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
