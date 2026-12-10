'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Link } from '../../i18n/navigation';
import { Tr } from '../ui/Tr';
import { media, mediaSrcSet } from '../../lib/media';
import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { HERO_VIDEO_CONFIG } from '../../config/heroVideoConfig';

interface HeroBackgroundVideoProps {
  onGetQuote: () => void;
  onViewWork: () => void;
}

const COVER_PHOTO_CANDIDATES = [
  media('/assets/Cover.png'),
  media('/assets/cover-photo.jpg'),
  media('/assets/cover-photo.png'),
  media('/assets/Cover%20photo.png'),
  HERO_VIDEO_CONFIG.posterImage,
  media('/assets/landing-hero-cover.jpg'),
];

export const HeroBackgroundVideo: React.FC<HeroBackgroundVideoProps> = ({
  onGetQuote,
  onViewWork,
}) => {
  const { tr } = useLanguage();
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [currentCover, setCurrentCover] = useState(COVER_PHOTO_CANDIDATES[0]);

  const handleImageError = () => {
    if (candidateIdx + 1 < COVER_PHOTO_CANDIDATES.length) {
      const nextIdx = candidateIdx + 1;
      setCandidateIdx(nextIdx);
      setCurrentCover(COVER_PHOTO_CANDIDATES[nextIdx]);
    }
  };

  return (
    <section
      id="hero-section"
      className="relative w-full overflow-hidden bg-[#FAF8F4] border-b border-[#E4DED5]"
    >
      {/* Background Static Cover Photo / Video (spans full hero on all viewports) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none">
        {HERO_VIDEO_CONFIG.videoUrl ? (
          <video
            src={HERO_VIDEO_CONFIG.videoUrl}
            poster={currentCover}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              objectPosition: HERO_VIDEO_CONFIG.desktopFocalPoint || 'center 45%',
            }}
          />
        ) : (
          <img
            src={currentCover}
            srcSet={candidateIdx === 0 ? mediaSrcSet('/assets/Cover.png') : undefined}
            sizes="100vw"
            fetchPriority="high"
            decoding="async"
            alt={tr("LS Media real estate presentation and architectural visual studio")}
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              objectPosition: HERO_VIDEO_CONFIG.desktopFocalPoint || 'center 45%',
            }}
          />
        )}

        {/* Desktop: Subtle, translucent warm-beige overlay with curved, feathered transition */}
        <div
          className="hidden md:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 95% 80% at 0% 55%, rgba(250, 248, 244, 0.56) 0%, rgba(250, 248, 244, 0.52) 28%, rgba(250, 248, 244, 0.44) 45%, rgba(250, 248, 244, 0.26) 62%, rgba(250, 248, 244, 0.10) 78%, rgba(250, 248, 244, 0.02) 88%, rgba(250, 248, 244, 0) 100%)',
          }}
        />

        {/* Mobile: Adapted curved translucent warm-beige overlay keeping architecture visible */}
        <div
          className="block md:hidden absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 120% 85% at 20% 50%, rgba(250, 248, 244, 0.58) 0%, rgba(250, 248, 244, 0.54) 35%, rgba(250, 248, 244, 0.42) 55%, rgba(250, 248, 244, 0.22) 72%, rgba(250, 248, 244, 0.06) 88%, rgba(250, 248, 244, 0) 100%)',
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 py-12 sm:py-16 md:py-20 lg:py-24 min-h-[520px] sm:min-h-[580px] lg:h-[80vh] lg:min-h-[580px] lg:max-h-[850px] flex flex-col justify-center">
        <div className="max-w-2xl text-left">
          <h1 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[58px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.14] font-['Josefin_Sans',sans-serif]">
            <Tr>Your Visual Partner in</Tr><br className="hidden sm:inline" /> <Tr>Property Marketing</Tr>
          </h1>

          {/* Three benefit lines with dark, high-contrast text and checkmarks */}
          <ul className="mt-6 sm:mt-7 space-y-2.5 sm:space-y-3 text-[16px] sm:text-[17px] text-[#253331] font-normal leading-[1.6]">
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#3E6665] shrink-0 mt-1 stroke-[2]" />
              <span className="leading-snug"><Tr>Delivery of 3D renderings within 3 working days</Tr></span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#3E6665] shrink-0 mt-1 stroke-[2]" />
              <span className="leading-snug"><Tr>Photo &amp; video editing within 24 hours</Tr></span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#3E6665] shrink-0 mt-1 stroke-[2]" />
              <span className="leading-snug"><Tr>Fast &amp; hassle-free</Tr></span>
            </li>
          </ul>

          {/* Action Buttons: Restyled for light background */}
          <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onGetQuote}
              className="inline-flex items-center justify-center px-6 py-3.5 bg-[#E9653B] hover:bg-[#D4542B] text-white text-[15px] font-semibold rounded-[8px] transition-all cursor-pointer min-h-[46px] shadow-xs"
            >
              <Tr>Get a quote</Tr>
            </button>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-[#FAF8F4] hover:bg-white text-[#253331] text-[15px] font-semibold rounded-[8px] border border-[#253331]/25 hover:border-[#253331]/60 shadow-2xs transition-all cursor-pointer min-h-[46px]"
            >
              <Tr>Our Portfolio</Tr>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
