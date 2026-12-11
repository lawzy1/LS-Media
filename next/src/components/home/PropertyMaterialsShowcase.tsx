'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import { media } from '../../lib/media';
import React, { useState, useRef } from 'react';
import { Play, Pause, Maximize2, MapPin, X, Volume2, VolumeX } from 'lucide-react';

interface PropertyMaterialsShowcaseProps {
  onOpenSampleProject?: () => void;
}

export const PropertyMaterialsShowcase: React.FC<PropertyMaterialsShowcaseProps> = () => {
  const { tr } = useLanguage();
  // Video playback states
  const [isPlaying16x9, setIsPlaying16x9] = useState(false);
  const [isPlayingReel, setIsPlayingReel] = useState(false);
  const [isMuted16x9, setIsMuted16x9] = useState(true);
  const [isMutedReel, setIsMutedReel] = useState(true);
  const [activeMediaModal, setActiveMediaModal] = useState<'film' | 'reel' | null>(null);

  const video16x9Ref = useRef<HTMLVideoElement | null>(null);
  const videoReelRef = useRef<HTMLVideoElement | null>(null);

  const togglePlay16x9 = () => {
    if (!video16x9Ref.current) return;
    if (isPlaying16x9) {
      video16x9Ref.current.pause();
      setIsPlaying16x9(false);
    } else {
      video16x9Ref.current.play().catch(() => {});
      setIsPlaying16x9(true);
    }
  };

  const togglePlayReel = () => {
    if (!videoReelRef.current) return;
    if (isPlayingReel) {
      videoReelRef.current.pause();
      setIsPlayingReel(false);
    } else {
      videoReelRef.current.play().catch(() => {});
      setIsPlayingReel(true);
    }
  };

  return (
    <section id="property-materials" className="py-16 sm:py-24 bg-[#FAF8F4] border-b border-[#E4DED5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* =========================================================================
            FEATURED SAMPLE PRESENTATION
           ========================================================================= */}
        <div className="space-y-8 sm:space-y-10">
          {/* Sample Presentation Header Bar */}
          <div className="pb-6 border-b border-[#E4DED5]">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D96D47]">
                  <Tr>Sample Project Presentation</Tr>
                </span>
                <span className="text-[#A4AAA7]">•</span>
                <span className="text-[13px] text-[#5E6461] flex items-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#3E6665]" />
                  <Tr>Alicante, Spain</Tr>
                </span>
              </div>
              <h3 className="text-[26px] sm:text-[32px] font-semibold text-[#253331] font-['Josefin_Sans',sans-serif] tracking-tight">
                <Tr>Modern Coastal Luxury Villa home</Tr>
              </h3>
            </div>
          </div>

          {/* Row 1 Titles: Căn thẳng hàng tuyệt đối trên cùng 1 hàng ngang, dùng dấu chấm cam căn giữa chữ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8">
              <h4 className="text-[17px] sm:text-[19px] font-bold text-[#253331] font-['Josefin_Sans',sans-serif] tracking-wide flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D96D47] inline-block shrink-0" aria-hidden="true" />
                <span><Tr>Architectural Film</Tr></span>
              </h4>
            </div>
            <div className="lg:col-span-4">
              <h4 className="text-[17px] sm:text-[19px] font-bold text-[#253331] font-['Josefin_Sans',sans-serif] tracking-wide flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D96D47] inline-block shrink-0" aria-hidden="true" />
                <span><Tr>Social Reel</Tr></span>
              </h4>
            </div>
          </div>

          {/* Row 1 Mockups: Display & Phone (Chân màn & đáy điện thoại thẳng hàng chân đế) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            {/* Architectural Film (iMac / Studio Display Mockup with Stand) */}
            <div className="lg:col-span-8 flex flex-col justify-end">
              {/* Complete Display Mockup with Stand */}
              <div className="w-full flex flex-col items-center justify-end">
                {/* Monitor Head (Display Screen) */}
                <div className="w-full relative rounded-[16px] sm:rounded-[20px] bg-[#1E2625] p-2 sm:p-2.5 pb-0 shadow-[0_20px_45px_rgba(0,0,0,0.2)] border border-[#253331] overflow-hidden">
                  {/* Top Camera Dot */}
                  <div className="absolute top-1.5 inset-x-0 flex items-center justify-center pointer-events-none z-20">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#3E4A48] border border-white/10" />
                  </div>

                  {/* Video Screen */}
                  <div className="relative aspect-[16/9.2] rounded-[8px] sm:rounded-[10px] overflow-hidden bg-black group">
                    <video
                      ref={video16x9Ref}
                      src={media("/assets/ls-media-hero.mp4")}
                      poster={media("/assets/Cover-800.webp")}
                      loop
                      preload="none"
                      muted={isMuted16x9}
                      playsInline
                      className="w-full h-full object-cover"
                      onPlay={() => setIsPlaying16x9(true)}
                      onPause={() => setIsPlaying16x9(false)}
                    />

                    {/* Play/Pause Center Trigger Overlay */}
                    {!isPlaying16x9 && (
                      <div
                        onClick={togglePlay16x9}
                        className="absolute inset-0 bg-black/35 backdrop-blur-[2px] flex items-center justify-center cursor-pointer transition-opacity"
                      >
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-[#253331] flex items-center justify-center shadow-xl group-hover:scale-105 group-hover:bg-[#E9653B] group-hover:text-white transition-all duration-300">
                          <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current translate-x-0.5" />
                        </div>
                      </div>
                    )}

                    {/* Bottom Controls Bar */}
                    <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-white text-[12px]">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={togglePlay16x9}
                          className="p-1.5 hover:text-[#E9653B] transition-colors cursor-pointer"
                          title={tr(isPlaying16x9 ? 'Pause' : 'Play')}
                        >
                          {isPlaying16x9 ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsMuted16x9(!isMuted16x9)}
                          className="p-1.5 hover:text-[#E9653B] transition-colors cursor-pointer"
                          title={tr(isMuted16x9 ? 'Unmute' : 'Mute')}
                        >
                          {isMuted16x9 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveMediaModal('film')}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/20 hover:bg-white/30 rounded text-[11.5px] transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span><Tr>Fullscreen</Tr></span>
                      </button>
                    </div>
                  </div>

                  {/* Brushed Aluminum Chin */}
                  <div className="h-6 sm:h-7 bg-gradient-to-b from-[#E7E4DD] to-[#D0CCC1] border-t border-[#BCB8AC] flex items-center justify-center -mx-2 sm:-mx-2.5">
                    <div className="w-4 h-0.5 rounded-full bg-[#8E8A80]/60" />
                  </div>
                </div>

                {/* Monitor Stand ("Chân màn" đặt thẳng hàng ngang với chân điện thoại) */}
                <div className="flex flex-col items-center w-full">
                  {/* Stand Neck */}
                  <div className="w-24 sm:w-28 h-10 sm:h-12 bg-gradient-to-b from-[#CBC7BC] via-[#B5B1A6] to-[#A39F94] border-x border-[#9E9A8F] shadow-inner" />
                  {/* Stand Foot / Base Plate */}
                  <div className="w-48 sm:w-56 h-3 bg-gradient-to-b from-[#E7E4DD] via-[#D5D1C6] to-[#BCB8AC] rounded-[3px] shadow-sm border border-[#A8A499]" />
                  {/* Surface Shadow */}
                  <div className="w-56 sm:w-64 h-2 bg-black/15 blur-[4px] rounded-full mt-1" />
                </div>
              </div>
            </div>

            {/* Social Reel (9:16 Vertical Phone) */}
            <div className="lg:col-span-4 flex flex-col justify-end">
              <div className="flex flex-col items-center justify-end w-full">
                <div className="relative mx-auto w-full max-w-[270px] sm:max-w-[285px] aspect-[9/16] rounded-[24px] overflow-hidden bg-black border-4 border-[#253331] shadow-xl group">
                  <video
                    ref={videoReelRef}
                    src={media("/assets/ls-media-hero.mp4")}
                    poster={media("/assets/Cover photo-800.webp")}
                    loop
                    preload="none"
                    muted={isMutedReel}
                    playsInline
                    className="w-full h-full object-cover"
                    onPlay={() => setIsPlayingReel(true)}
                    onPause={() => setIsPlayingReel(false)}
                  />

                  {/* Play Button Overlay */}
                  {!isPlayingReel && (
                    <div
                      onClick={togglePlayReel}
                      className="absolute inset-0 bg-black/40 backdrop-blur-[1px] flex flex-col items-center justify-center cursor-pointer transition-opacity"
                    >
                      <div className="w-14 h-14 rounded-full bg-white/95 text-[#253331] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#D96D47] group-hover:text-white transition-all duration-300">
                        <Play className="w-6 h-6 fill-current translate-x-0.5" />
                      </div>
                    </div>
                  )}

                  {/* Bottom audio & control bar */}
                  <div className="absolute bottom-3 inset-x-3 text-white flex items-center justify-between p-2 bg-gradient-to-t from-black/80 to-transparent rounded-[10px]">
                    <button
                      type="button"
                      onClick={togglePlayReel}
                      className="text-white hover:text-[#D96D47] transition-colors cursor-pointer"
                    >
                      {isPlayingReel ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsMutedReel(!isMutedReel)}
                      className="text-white hover:text-[#D96D47] transition-colors cursor-pointer"
                    >
                      {isMutedReel ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                {/* Surface Shadow under phone (thẳng hàng chân màn) */}
                <div className="w-44 sm:w-48 h-2 mx-auto bg-black/15 blur-[4px] rounded-full mt-1" />
              </div>
            </div>
          </div>

          {/* Row 2: 3D Visuals & Floor Plans (Dấu chấm tròn màu cam căn giữa chữ) */}
          <div className="pt-8 sm:pt-10 border-t border-[#E4DED5] space-y-4">
            <h4 className="text-[17px] sm:text-[19px] font-bold text-[#253331] font-['Josefin_Sans',sans-serif] tracking-wide flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D96D47] inline-block shrink-0" aria-hidden="true" />
              <span><Tr>3D Visuals &amp; Floor Plans</Tr></span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Exterior Render */}
              <div className="group relative aspect-[16/10] rounded-[10px] overflow-hidden border border-[#E4DED5] bg-[#F2EDE5] shadow-xs">
                <img loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85"
                  alt={tr("Modern Coastal Luxury Villa Exterior Architecture")}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <span className="text-[13px] font-medium leading-snug">
                    <Tr>Exterior Architecture &amp; Infinity Pool</Tr>
                  </span>
                </div>
              </div>

              {/* Interior Render */}
              <div className="group relative aspect-[16/10] rounded-[10px] overflow-hidden border border-[#E4DED5] bg-[#F2EDE5] shadow-xs">
                <img loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
                  alt={tr("Modern Coastal Luxury Villa Interior Living Space")}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <span className="text-[13px] font-medium leading-snug">
                    <Tr>Interior Open Living &amp; Dining</Tr>
                  </span>
                </div>
              </div>

              {/* Furnished 3D Floor Plan */}
              <div className="group relative aspect-[16/10] rounded-[10px] overflow-hidden border border-[#E4DED5] bg-white shadow-xs">
                <img loading="lazy" decoding="async"
                  src={media("/assets/Floorplan.jpg")}
                  alt={tr("Modern Coastal Luxury Villa Furnished 3D Floor Plan")}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <span className="text-[13px] font-medium leading-snug">
                    <Tr>Furnished 3D Floor Plan</Tr>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Video Modal */}
      {activeMediaModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full bg-black rounded-[14px] overflow-hidden border border-white/20">
            <button
              type="button"
              onClick={() => setActiveMediaModal(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-[#D96D47] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              src={media("/assets/ls-media-hero.mp4")}
              controls
              autoPlay
              className="w-full max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
