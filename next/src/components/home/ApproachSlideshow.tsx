'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import { media } from '../../lib/media';
import React, { useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BeforeAfterSlider } from '../ui/BeforeAfterSlider';

interface SlideData {
  id: string;
  num: string;
  title: string;
  body: string;
  accentLine?: string;
  closingLine?: string;
}

export const ApproachSlideshow: React.FC = () => {
  const { tr } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slide1SrcIdx, setSlide1SrcIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const slide1Candidates = [
    media('/assets/Slide 01_03.jpg'),
    media('/assets/Slide%2001_03.jpg'),
    media('/assets/slide 01_03.jpg'),
    media('/assets/Slide 01-03.jpg'),
    media('/assets/Slide 01-03.jpeg'),
    media('/assets/Slide 01-03.png'),
    media('/assets/slide 01-03.jpg'),
    media('/assets/slide 01-03.jpeg'),
    media('/assets/slide 01-03.png'),
    media('/assets/slide-01.jpg'),
    media('/assets/slide-01.jpeg'),
    media('/assets/slide-01.png'),
    media('/assets/slide 01.jpg'),
    media('/assets/slide 01.jpeg'),
    media('/assets/slide 01.png'),
    media('/assets/slide1.jpg'),
    media('/assets/slide1.jpeg'),
    media('/assets/slide1.png'),
    media('/assets/Slide-01.jpg'),
    media('/assets/Slide 01.jpg'),
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
  ];

  const slides: SlideData[] = [
    {
      id: 'slide-01',
      num: '01',
      title: 'Real estate media that makes listings stand out.',
      body: 'Help buyers see the potential of every property. From polished photos and videos to detailed floor plans and photorealistic 3D renders, we create visuals that make your listings clear, compelling and ready to share.',
    },
    {
      id: 'slide-02',
      num: '02',
      title: 'One property. One complete media package.',
      body: 'Bring your property marketing together with one team. Combine photo and video editing, 3D renders and floor plans in a package tailored to your project.',
      accentLine: 'For listing platforms, websites and social media.',
    },
    {
      id: 'slide-03',
      num: '03',
      title: 'We handle the visuals. You focus on selling.',
      body: 'Fast turnaround, consistent quality and a straightforward process—from your first brief to the final files.',
      closingLine: 'Better media. Stronger listings. Faster sales.',
    },
  ];

  const totalSlides = slides.length;

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  }, [totalSlides]);

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  }, [totalSlides]);

  // Keyboard navigation for accessible slideshow
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  // Touch Swipe for Mobile (ensuring swipe doesn't conflict with slide navigation)
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const diffX = touch.clientX - touchStartRef.current.x;
    const diffY = touch.clientY - touchStartRef.current.y;

    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
      if (diffX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartRef.current = null;
  };

  const activeSlideData = slides[currentSlide];

  return (
    <section
      aria-label={tr("Interactive Overview")}
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F4] border-b border-[#E4DED5]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div
          ref={containerRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6665] rounded-[12px] transition-all"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center min-h-[460px] lg:min-h-[500px]">
            {/* =========================================================================
                LEFT COLUMN: TEXT & CONTROLS (~40% on desktop)
            ========================================================================= */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full py-2">
              <div className="space-y-4 sm:space-y-5">
                {/* Animated Slide Content */}
                <div
                  key={`text-${currentSlide}`}
                  className="space-y-4 animate-in fade-in slide-in-from-right-3 duration-400 fill-mode-both"
                >
                  <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.2]">
                    <Tr>{activeSlideData.title}</Tr>
                  </h2>

                  <p className="text-[16px] sm:text-[17px] text-[#5E6461] font-normal leading-[1.65]">
                    <Tr>{activeSlideData.body}</Tr>
                  </p>

                  {/* Optional Slide 02 Accent line */}
                  {activeSlideData.accentLine && (
                    <div className="pt-1">
                      <span className="inline-block text-[14px] font-semibold text-[#253331] bg-white border border-[#E4DED5] px-3.5 py-1.5 rounded-[6px] shadow-2xs">
                        {activeSlideData.accentLine}
                      </span>
                    </div>
                  )}

                  {/* Optional Slide 03 Closing line */}
                  {activeSlideData.closingLine && (
                    <div className="pt-2 border-t border-[#E4DED5] mt-2">
                      <p className="text-[17px] sm:text-[18px] font-bold text-[#253331] tracking-[-0.01em]">
                        {activeSlideData.closingLine}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Slide Navigation & Indicator Strip */}
              <div className="pt-8 sm:pt-10 flex items-center justify-between border-t border-[#E4DED5] mt-6 sm:mt-8">
                {/* Slide Counter & Progress bars */}
                <div className="flex items-center gap-4">
                  <span className="text-[14px] sm:text-[15px] font-semibold text-[#253331]">
                    {activeSlideData.num}{' '}
                    <span className="text-[#5E6461] font-normal">/ 03</span>
                  </span>

                  {/* Clickable Progress Bars */}
                  <div className="flex items-center gap-1.5" role="tablist" aria-label={tr("Slideshow pagination")}>
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={currentSlide === idx}
                        aria-label={`${tr("Go to slide")} ${idx + 1}`}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          currentSlide === idx
                            ? 'w-8 bg-[#3E6665]'
                            : 'w-2 bg-[#E4DED5] hover:bg-[#3E6665]/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Arrow Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={tr("Previous slide")}
                    className="w-11 h-11 rounded-full border border-[#E4DED5] bg-white hover:bg-[#F2EDE5] text-[#253331] hover:text-[#3E6665] flex items-center justify-center transition-colors cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6665]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={tr("Next slide")}
                    className="w-11 h-11 rounded-full border border-[#E4DED5] bg-white hover:bg-[#F2EDE5] text-[#253331] hover:text-[#3E6665] flex items-center justify-center transition-colors cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3E6665]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* =========================================================================
                RIGHT COLUMN: PURPOSEFUL HIGH-QUALITY VISUALS (~60% on desktop)
            ========================================================================= */}
            <div className="lg:col-span-7 relative w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] flex items-center justify-center">
              {/* SLIDE 01: Single clean high-res image (No floating inset) */}
              {currentSlide === 0 && (
                <div
                  key="media-slide-0"
                  className="relative w-full h-full flex items-center justify-center animate-in fade-in slide-in-from-right-4 duration-400"
                >
                  <div className="relative w-full aspect-[16/10] rounded-[10px] overflow-hidden border border-[#E4DED5] bg-[#F2EDE5] shadow-sm">
                    <img decoding="async"
                      src={slide1Candidates[slide1SrcIdx] || slide1Candidates[slide1Candidates.length - 1]}
                      alt={tr("Photorealistic architectural exterior rendering")}
                      loading="lazy"
                      onError={() => {
                        if (slide1SrcIdx < slide1Candidates.length - 1) {
                          setSlide1SrcIdx((prev) => prev + 1);
                        }
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white px-2.5 py-1 rounded text-[11px] font-sans font-medium tracking-wide">
                      <Tr>3D Exterior Visual</Tr>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 02: Before / After interactive drag slider */}
              {currentSlide === 1 && (
                <div
                  key="media-slide-1"
                  className="relative w-full h-full flex flex-col items-center justify-center animate-in fade-in slide-in-from-right-4 duration-400"
                >
                  <div className="w-full rounded-[10px] overflow-hidden border border-[#E4DED5] bg-white shadow-sm p-1">
                    <BeforeAfterSlider
                      beforeImage={[
                        media('/assets/Virtual Staging_before.jpg'),
                        media('/assets/Virtual-Staging-before.jpg'),
                        media('/assets/virtual-staging-before.jpg'),
                        media('/assets/virtual-staging_before.jpg'),
                        media('/assets/slide-02-before.jpg'),
                        media('/assets/slide 02 before.jpg'),
                        media('/assets/slide 02 before-1.jpg'),
                        media('/assets/slide 02 before.png'),
                        media('/assets/slide 02 before.jpeg'),
                        media('/assets/slide 02_before.jpg'),
                        media('/assets/Slide 02 before.jpg'),
                        media('/assets/Slide 02-03 before.jpg'),
                        media('/assets/slide 02-03 before.jpg'),
                        media('/assets/slide02-before.jpg'),
                      ]}
                      beforeFallback="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80"
                      afterImage={[
                        media('/assets/Virtual Staging_after.jpg'),
                        media('/assets/Virtual-Staging-after.jpg'),
                        media('/assets/virtual-staging-after.jpg'),
                        media('/assets/virtual-staging_after.jpg'),
                        media('/assets/slide-02-after.jpg'),
                        media('/assets/slide 02 after.jpg'),
                        media('/assets/slide 02 after.png'),
                        media('/assets/slide 02 after.jpeg'),
                        media('/assets/slide 02_after.jpg'),
                        media('/assets/slide-02-after.jpg'),
                        media('/assets/Slide 02 after.jpg'),
                      ]}
                      afterFallback="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85"
                      beforeLabel="Before (Vacant Room)"
                      afterLabel="After (Virtual Staging)"
                      aspectRatioClass="aspect-[16/10] rounded-[8px]"
                    />
                  </div>
                  <p className="text-[12px] text-[#5E6461] mt-2 font-medium">
                    <Tr>Drag slider to compare vacant vs staged &amp; styled presentation</Tr>
                  </p>
                </div>
              )}

              {/* SLIDE 03: Before / After interactive drag slider */}
              {currentSlide === 2 && (
                <div
                  key="media-slide-2"
                  className="relative w-full h-full flex flex-col items-center justify-center animate-in fade-in slide-in-from-right-4 duration-400"
                >
                  <div className="w-full rounded-[10px] overflow-hidden border border-[#E4DED5] bg-white shadow-sm p-1">
                    <BeforeAfterSlider
                      beforeImage={media("/assets/slide 03 before.jpg")}
                      beforeFallback="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=60&sat=-40&brightness=-25"
                      afterImage={media("/assets/slide 03 after.jpg")}
                      afterFallback="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
                      beforeLabel="Before (Raw Bracket)"
                      afterLabel="After (LS Media Retouch)"
                      aspectRatioClass="aspect-[16/10] rounded-[8px]"
                    />
                  </div>
                  <p className="text-[12px] text-[#5E6461] mt-2 font-medium">
                    <Tr>Drag slider to compare raw bracket vs retouched delivery</Tr>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
