'use client';
import { Tr } from '../../components/ui/Tr';
import { media } from '../../lib/media';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useMockStore } from '../../data/mockStore';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';

interface ReferencePortfolioItem {
  tileClass: string;
  title: string;
  region: string;
  category: string;
  description: string;
  deliverables?: string[];
  src: string;
  fallbackSrc: string;
}

const REFERENCE_ITEMS: ReferencePortfolioItem[] = [
  {
    tileClass: 'tile-villa',
    title: 'Costa Blanca Villa',
    region: 'SPAIN',
    category: '3D Exterior Visualisation',
    description: 'A contemporary coastal villa visualised for property marketing, balancing board-formed concrete, warm timber cladding, and reflective pool under Mediterranean sunlight.',
    deliverables: ['Daylight Renders', 'Dusk Atmosphere', '4K Ultra-HD Stills'],
    src: media('/assets/landing-hero-cover.jpg'),
    fallbackSrc: media('/assets/cover-photo.jpg'),
  },
  {
    tileClass: 'tile-interior',
    title: 'Modern Mediterranean',
    region: 'SPAIN',
    category: '3D Interior Visualisation',
    description: 'Light-filled interior spaces and Mediterranean-inspired material details showcasing bespoke kitchen joinery, open-plan dining, and panoramic coastal evening lighting.',
    deliverables: ['Custom Joinery', 'Daylight Simulation', 'Ultra-HD View'],
    src: media('/assets/Interior design.png'),
    fallbackSrc: media('/assets/slide-02-after.jpg'),
  },
  {
    tileClass: 'tile-apartments',
    title: 'Riverside Apartments',
    region: 'BELGIUM',
    category: 'Residential Architecture',
    description: 'Residential architecture with layered green terraces, expansive glazing, and contextual urban integration along the riverfront.',
    deliverables: ['Street Context', 'Terrace Simulation', 'Masterplan Renders'],
    src: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85',
    fallbackSrc: media('/assets/Photo video editing.jpg'),
  },
  {
    tileClass: 'tile-holiday',
    title: 'Holiday Villas',
    region: 'SPAIN',
    category: 'Property Marketing Visuals',
    description: 'Holiday home lifestyle visualisation emphasizing relaxed indoor-outdoor living, natural stone masonry, and sun-soaked private pool terrace.',
    deliverables: ['Exterior Sunset', 'Pool Deck', 'Marketing Suite'],
    src: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
    fallbackSrc: media('/assets/landing-hero-cover.jpg'),
  },
  {
    tileClass: 'tile-coastal',
    title: 'Coastal Residence',
    region: 'SPAIN',
    category: 'Architectural Visuals & Film',
    description: 'Waterfront cliffside residence capturing panoramic horizon views, infinity pool reflection, and warm evening twilight ambiance.',
    deliverables: ['Cinematic Walkthrough', '4K 60fps Reel', 'Stills'],
    src: media('/assets/Architectural animation Video_.jpg'),
    fallbackSrc: media('/assets/photo-03-after-web.jpg'),
  },
  {
    tileClass: 'tile-forest',
    title: 'Forest Retreat',
    region: 'NETHERLANDS',
    category: '3D Visualisation',
    description: 'Contemporary pavilion architecture nestled within private woodland, balancing dark stained timber, floor-to-ceiling glass, and natural mossy surroundings.',
    deliverables: ['Seasonal Lighting', 'Forest Simulation', '4K Stills'],
    src: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1400&q=85',
    fallbackSrc: media('/assets/3D Rendering.jpg'),
  },
  {
    tileClass: 'tile-development',
    title: 'Development Campaign',
    region: 'BELGIUM',
    category: 'Off-Plan Launch Suite',
    description: 'Exterior visualisation and complete off-plan marketing launch suite for a boutique urban development, including street elevations and entrance courtyard.',
    deliverables: ['Masterplan Render', 'Street Level', 'Brochure Visuals'],
    src: media('/assets/3D Rendering.jpg'),
    fallbackSrc: media('/assets/landing-hero-cover.jpg'),
  },
  {
    tileClass: 'tile-bedroom',
    title: 'Interior Visualisation',
    region: 'SPAIN',
    category: 'Virtual Staging & CGI',
    description: 'Calm master bedroom and private suite visualisation, emphasizing tactile linens, warm oak finishes, and soft morning shadow patterns.',
    deliverables: ['Tactile Materials', 'Natural Sunlight', '4K Detail'],
    src: media('/assets/slide-02-after.jpg'),
    fallbackSrc: media('/assets/photo-04-after-web.jpg'),
  },
  {
    tileClass: 'tile-pool',
    title: 'Private Residence',
    region: 'SPAIN',
    category: 'Architectural Exterior',
    description: 'A sculptural villa exterior with pool and generous outdoor living areas, designed for year-round entertaining under coastal skies.',
    deliverables: ['Night Lighting Study', 'Landscape Simulation', '4K Render'],
    src: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85',
    fallbackSrc: media('/assets/Cover.png'),
  },
];

const getTileLayoutClass = (index: number): string => {
  const patternIndex = index % 7;
  switch (patternIndex) {
    case 0:
      return 'tile-60'; // Row 1 left (60%)
    case 1:
      return 'tile-40'; // Row 1 right (40%)
    case 2:
      return 'tile-panoramic'; // Row 2 full-width panoramic (100%)
    case 3:
      return 'tile-50'; // Row 3 left (50%)
    case 4:
      return 'tile-50'; // Row 3 right (50%)
    case 5:
      return 'tile-40'; // Row 4 left (40%)
    case 6:
      return 'tile-60'; // Row 4 right (60%)
    default:
      return 'tile-50';
  }
};

export const ProjectsPage: React.FC = () => {
  const { tr } = useLanguage();
  const { openQuoteModal } = useMockStore();
  const { t } = useLanguage();

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const activeItem = lightboxIndex !== null ? REFERENCE_ITEMS[lightboxIndex] : null;

  // Lightbox handlers
  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % REFERENCE_ITEMS.length : null));
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + REFERENCE_ITEMS.length) % REFERENCE_ITEMS.length : null));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        showNext();
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [lightboxIndex, showNext, showPrev]);

  // Touch swipe support for mobile lightbox
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        showNext();
      } else {
        showPrev();
      }
    }
    touchStartXRef.current = null;
  };

  const handleImageFallback = (e: React.SyntheticEvent<HTMLImageElement>, fallbackUrl: string) => {
    if (e.currentTarget.src !== fallbackUrl) {
      e.currentTarget.src = fallbackUrl;
    }
  };

  return (
    <div className="portfolio-page">
      <style>{`
        .portfolio-page {
          --paper: #f7f5f1;
          --ink: #1f3734;
          --orange: #d96d47;
          --green: #476565;
          background: var(--paper);
          color: var(--ink);
          font-family: 'Manrope', Arial, sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }
        .portfolio-page .shell {
          max-width: 1500px;
          margin: 0 auto;
          overflow: hidden;
        }

        /* 1. HERO - Transparent Architectural Cover with Gradient Blend */
        .portfolio-page .hero {
          min-height: 255px;
          position: relative;
          padding-top: 24px;
        }
        .portfolio-page .heroimage {
          position: absolute;
          right: 0;
          top: 0;
          width: 72%;
          height: 100%;
          background-image: linear-gradient(90deg, var(--paper) 0%, rgba(247,245,241,.98) 10%, rgba(247,245,241,.6) 29%, rgba(247,245,241,.05) 55%, rgba(247,245,241,0) 100%),
                            url(media("/assets/cover-photo.jpg"));
          background-position: center, center;
          background-size: cover;
          z-index: 0;
        }
        .portfolio-page .hero::after {
          content: '';
          pointer-events: none;
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 28px;
          background: linear-gradient(0deg, var(--paper), transparent);
        }
        .portfolio-page .herocopy {
          position: relative;
          z-index: 2;
          margin-left: 4.1%;
          max-width: 600px;
          padding-top: 18px;
        }
        .portfolio-page .eyebrow {
          font-size: 12px;
          letter-spacing: 3px;
          color: var(--orange);
          font-weight: 700;
          font-family: 'Josefin Sans', Arial, sans-serif;
          text-transform: uppercase;
        }
        .portfolio-page .herocopy h1 {
          font-family: var(--font-serif), Georgia, 'Times New Roman', serif !important;
          font-size: clamp(44px, 6vw, 80px) !important;
          font-weight: 400 !important;
          line-height: 1.04 !important;
          letter-spacing: -0.02em !important;
          margin: 12px 0 0 !important;
          color: #1f3734 !important;
        }
        .portfolio-page .lead {
          font-size: 19px;
          max-width: 450px;
          line-height: 1.35;
          color: #7e8582;
          margin: 8px 0 12px;
          font-family: 'Manrope', Arial, sans-serif;
        }
        .portfolio-page .subline {
          font-size: clamp(14px, 1.3vw, 16px);
          line-height: 1.6;
          color: #5E6461;
          max-width: 580px;
          display: flex;
          gap: 15px;
          align-items: flex-start;
          font-family: 'Manrope', Arial, sans-serif;
          margin-top: 14px;
        }
        .portfolio-page .subline:before {
          content: '';
          height: 2px;
          width: 22px;
          min-width: 22px;
          background: var(--orange);
          margin-top: 11px;
        }
        .portfolio-page .markets {
          position: absolute;
          z-index: 2;
          right: 4.3%;
          bottom: 22px;
          font-size: 9px;
          letter-spacing: 2.2px;
          font-family: 'Manrope', Arial, sans-serif;
          font-weight: 700;
          color: var(--ink);
        }
        .portfolio-page .markets:before {
          content: '— ';
          color: var(--orange);
          font-size: 18px;
          margin-right: 12px;
        }

        /* 2. MAIN GALLERY - Editorial CSS Grid Layout */
        .portfolio-page .gallery-grid {
          display: grid;
          grid-template-columns: repeat(10, minmax(0, 1fr));
          gap: 16px;
          margin: 40px 4.1% 88px;
        }
        .portfolio-page .portfolio-tile {
          position: relative;
          width: 100%;
          overflow: hidden;
          border-radius: 11px;
          padding: 0;
          background: #253331;
          border: 0;
          display: block;
          text-align: left;
          color: #fff;
          cursor: pointer;
        }
        .portfolio-page .portfolio-tile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .5s ease;
        }
        .portfolio-page .portfolio-tile:hover img {
          transform: scale(1.035);
        }
        .portfolio-page .portfolio-tile:after {
          content: '';
          position: absolute;
          inset: 38% 0 0;
          background: linear-gradient(0deg, rgba(0,0,0,.68) 0%, rgba(0,0,0,.22) 65%, transparent 100%);
          pointer-events: none;
        }
        .portfolio-page .portfolio-tile .label {
          position: absolute;
          z-index: 1;
          bottom: 22px;
          left: 24px;
          font-size: 16px;
          font-weight: 600;
          text-shadow: 0 1px 4px rgba(0,0,0,0.7);
          font-family: 'Manrope', Arial, sans-serif;
        }
        .portfolio-page .portfolio-tile .label small {
          display: block;
          font-size: 9px;
          letter-spacing: 2px;
          margin-top: 5px;
          font-family: 'Josefin Sans', Arial, sans-serif;
          color: rgba(255,255,255,0.88);
          text-transform: uppercase;
          font-weight: 700;
        }
        .portfolio-page .portfolio-tile .circle {
          position: absolute;
          z-index: 2;
          right: 22px;
          bottom: 22px;
          border: 1px solid rgba(255,255,255,0.85);
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          font-size: 21px;
          font-weight: 300;
          color: #fff;
          transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }
        .portfolio-page .portfolio-tile:hover .circle {
          background-color: var(--orange);
          border-color: var(--orange);
          transform: scale(1.06);
        }

        /* Editorial Alternating Compositions with Defined Rows */
        /* Row 1: 60% / 40% */
        .portfolio-page .tile-60 { grid-column: span 6; height: 540px; }
        .portfolio-page .tile-40 { grid-column: span 4; height: 540px; }
        /* Row 2: Full-width panoramic image (100%) */
        .portfolio-page .tile-panoramic { grid-column: span 10; height: 500px; }
        /* Row 3: 50% / 50% */
        .portfolio-page .tile-50 { grid-column: span 5; height: 540px; }

        @media (min-width: 1440px) {
          .portfolio-page .tile-60,
          .portfolio-page .tile-40,
          .portfolio-page .tile-50 {
            height: 580px;
          }
          .portfolio-page .tile-panoramic {
            height: 540px;
          }
        }

        /* Tablet Responsive (max-width: 900px): 1-2 images per row */
        @media (max-width: 900px) {
          .portfolio-page .heroimage { width: 85%; }
          .portfolio-page .gallery-grid {
            gap: 14px;
            margin: 32px 4% 52px;
          }
          .portfolio-page .tile-60 { grid-column: span 6; height: 440px; }
          .portfolio-page .tile-40 { grid-column: span 4; height: 440px; }
          .portfolio-page .tile-panoramic { grid-column: span 10; height: 380px; }
          .portfolio-page .tile-50 { grid-column: span 5; height: 440px; }
          .portfolio-page .portfolio-tile .label { bottom: 16px; left: 18px; font-size: 15px; }
          .portfolio-page .portfolio-tile .circle { right: 16px; bottom: 16px; width: 32px; height: 32px; font-size: 18px; }
        }

        /* Mobile Responsive (max-width: 640px): 1 image per row */
        @media (max-width: 640px) {
          .portfolio-page .hero { min-height: 310px; padding-top: 10px; }
          .portfolio-page .heroimage {
            width: 100%;
            height: 100%;
            opacity: .77;
            background-image: linear-gradient(90deg, var(--paper), rgba(247,245,241,.8) 47%, transparent 100%),
                              linear-gradient(0deg, var(--paper), transparent 60%),
                              url(media("/assets/cover-photo.jpg"));
          }
          .portfolio-page .herocopy { padding-top: 24px; margin-left: 5%; max-width: 89%; }
          .portfolio-page .herocopy h1 { font-size: clamp(40px, 5.2vw, 66px); }
          .portfolio-page .lead { font-size: 16px; max-width: 310px; }
          .portfolio-page .subline { font-size: 11px; max-width: 320px; }
          .portfolio-page .markets { font-size: 8px; right: 5%; bottom: 8px; }
          .portfolio-page .gallery-grid {
            grid-template-columns: 1fr;
            gap: 14px;
            margin: 20px 4% 40px;
          }
          .portfolio-page .portfolio-tile,
          .portfolio-page .tile-60,
          .portfolio-page .tile-40,
          .portfolio-page .tile-panoramic,
          .portfolio-page .tile-50 {
            grid-column: span 1 !important;
            height: 320px !important;
            border-radius: 11px;
          }
          .portfolio-page .portfolio-tile .label { font-size: 13px; left: 14px; bottom: 14px; }
          .portfolio-page .portfolio-tile .circle { display: none; }
        }

        /* 3. LIGHTBOX MODAL */
        .portfolio-lightbox {
          position: fixed;
          inset: 0;
          background: rgba(24,39,37,.52);
          backdrop-filter: blur(4px);
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4vw;
        }
        .portfolio-dialog {
          width: min(1120px, 96vw);
          max-height: 90vh;
          background: var(--paper);
          border-radius: 16px;
          box-shadow: 0 18px 55px rgba(0,0,0,0.32);
          display: grid;
          grid-template-columns: minmax(0, 1.9fr) minmax(280px, .88fr);
          overflow: hidden;
        }
        .portfolio-viewer {
          background: #142321;
          position: relative;
          min-height: 430px;
          display: grid;
          place-items: center;
        }
        .portfolio-viewer img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          max-height: 78vh;
        }
        .portfolio-arr {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          height: 40px;
          width: 40px;
          background: #244441e6;
          border: 0;
          border-radius: 50%;
          color: white;
          font-size: 25px;
          cursor: pointer;
          display: grid;
          place-items: center;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .portfolio-arr:hover {
          background: #193330;
          transform: translateY(-50%) scale(1.05);
        }
        .portfolio-arr.prev { left: 14px; }
        .portfolio-arr.next { right: 14px; }
        .portfolio-counter {
          position: absolute;
          bottom: 14px;
          left: 20px;
          color: white;
          font-size: 12px;
          font-family: 'Manrope', Arial, sans-serif;
          letter-spacing: 0.5px;
        }
        .portfolio-details {
          padding: 48px 32px 30px;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #FAF8F5;
        }
        .portfolio-details .close-btn {
          position: absolute;
          right: 18px;
          top: 15px;
          border: 0;
          background: transparent;
          color: #6f7772;
          font-size: 28px;
          cursor: pointer;
          line-height: 1;
          transition: color 0.15s ease;
        }
        .portfolio-details .close-btn:hover {
          color: var(--ink);
        }
        .portfolio-details .region-tag {
          font-size: 10px;
          letter-spacing: 2px;
          color: #8b948e;
          font-family: 'Josefin Sans', sans-serif;
          font-weight: 700;
          text-transform: uppercase;
        }
        .portfolio-details h2 {
          font: 400 36px/1.1 var(--font-serif), Georgia, serif;
          margin: 14px 0 10px;
          color: var(--ink);
        }
        .portfolio-details p {
          font-size: 13.5px;
          line-height: 1.85;
          color: #727e78;
          font-family: 'Manrope', sans-serif;
        }
        .portfolio-details hr {
          width: 35px;
          border: 0;
          height: 2px;
          background: var(--orange);
          margin: 20px 0 16px;
        }
        .portfolio-details .note {
          font-size: 12px;
          color: #6f7772;
          font-family: 'Manrope', sans-serif;
        }

        @media (max-width: 600px) {
          .portfolio-dialog {
            grid-template-columns: 1fr;
            overflow-y: auto;
          }
          .portfolio-viewer {
            min-height: 220px;
            max-height: 52vh;
          }
          .portfolio-details {
            padding: 24px;
          }
          .portfolio-details h2 {
            font-size: 24px;
          }
          .portfolio-lightbox {
            padding: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio-page .tile img {
            transition: none;
          }
        }
      `}</style>

      <div className="shell">
        {/* 1. Shared PageHeader with Architectural Cover Background */}
        <PageHeader
          title={t('hero.portfolio', 'Portfolio')}
          subtitle={t('hero.sub', "Explore selected works we've brought to life over the years.")}
          backgroundImage={media("/assets/cover-photo.jpg")}
          markets={t('hero.countries', 'SPAIN / BELGIUM / NETHERLANDS')}
        />

        {/* =========================================================================
            2. EDITORIAL GALLERY (Alternating Compositions, Max 2 per Row)
           ========================================================================= */}
        <main className="gallery-grid" aria-label={tr("Selected project gallery")}>
          {REFERENCE_ITEMS.map((item, index) => {
            const layoutClass = getTileLayoutClass(index);
            return (
              <button
                key={index}
                type="button"
                className={`portfolio-tile ${layoutClass}`}
                data-index={index}
                aria-label={`${tr("Open")} ${tr(item.title)}`}
                onClick={() => openLightbox(index)}
              >
                <img decoding="async"
                  src={item.src}
                  alt={tr(item.title as string)}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : undefined}
                  onError={(e) => handleImageFallback(e, item.fallbackSrc)}
                />
                <span className="label">
                  <Tr>{item.title}</Tr>
                  <small><Tr>{item.region}</Tr></small>
                </span>
                <span className="circle" aria-hidden="true">
                  →
                </span>
              </button>
            );
          })}
        </main>
      </div>

      {/* =========================================================================
          4. INTERACTIVE LIGHTBOX DIALOG
         ========================================================================= */}
      {activeItem && (
        <div
          className="portfolio-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={tr("Portfolio image viewer")}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="portfolio-dialog">
            {/* Left Viewer */}
            <div
              className="portfolio-viewer"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img loading="lazy" decoding="async"
                src={activeItem.src}
                alt={tr(activeItem.title as string)}
                onError={(e) => handleImageFallback(e, activeItem.fallbackSrc)}
              />
              <button
                type="button"
                className="portfolio-arr prev"
                aria-label={tr("Previous image")}
                onClick={showPrev}
              >
                ‹
              </button>
              <button
                type="button"
                className="portfolio-arr next"
                aria-label={tr("Next image")}
                onClick={showNext}
              >
                ›
              </button>
              <span className="portfolio-counter">
                {lightboxIndex! + 1} / {REFERENCE_ITEMS.length}
              </span>
            </div>

            {/* Right Details Panel */}
            <div className="portfolio-details">
              <div>
                <button
                  type="button"
                  className="close-btn"
                  aria-label={tr("Close")}
                  onClick={closeLightbox}
                >
                  ×
                </button>
                <span className="region-tag"><Tr>{activeItem.region}</Tr></span>
                <h2><Tr>{activeItem.title}</Tr></h2>
                <p><Tr>{activeItem.description}</Tr></p>

                {activeItem.deliverables && (
                  <div className="mt-4 pt-3 border-t border-[#E4DED5]/80 space-y-1.5">
                    <span className="text-[10.5px] uppercase tracking-wider font-semibold text-[#8b948e] font-['Josefin_Sans',sans-serif]">
                      {t('modal.deliverables', 'Deliverables & Scope')}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeItem.deliverables.map((deliv, i) => (
                        <span
                          key={i}
                          className="text-[12px] bg-white border border-[#E4DED5] text-[#253331] px-2.5 py-0.5 rounded-[4px] font-['Manrope',sans-serif]"
                        >
                          <Tr>{deliv}</Tr>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <hr />
                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="note"><Tr>LS Media / Selected Work</Tr></div>
                  <button
                    type="button"
                    onClick={() => {
                      closeLightbox();
                      openQuoteModal(activeItem.category, `Inquiring about ${activeItem.title}`);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D96D47] hover:bg-[#C25A36] text-white text-[13px] font-semibold rounded-[6px] transition-colors cursor-pointer shadow-xs"
                  >
                    <span>{t('cta.requestProposal', 'Request proposal')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
