'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../ui/Tr';
import React, { useEffect, useRef, useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize2, Sparkles, Film, CheckCircle2 } from 'lucide-react';
import { BROCHURE_CONFIG } from '../../data/brochureData';

interface FilmShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FilmShowcaseModal: React.FC<FilmShowcaseModalProps> = ({ isOpen, onClose }) => {
  const { tr } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      setIsPlaying(true);
    } else {
      document.body.style.overflow = '';
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration || 1;
    setProgress((current / duration) * 100);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    videoRef.current.currentTime = pos * (videoRef.current.duration || 0);
  };

  const handleFullScreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  if (!isOpen) return null;

  const film = BROCHURE_CONFIG.featuredFilm;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[#0F1918]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-8 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#152322] border border-[#2D4543] rounded-[14px] shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#253937] bg-[#121E1D] text-white">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E9653B] animate-pulse" />
            <span className="font-['Josefin_Sans',sans-serif] tracking-[0.18em] uppercase text-[11px] text-[#E9653B] font-semibold">
              <Tr>LS Media Screening Room</Tr>
            </span>
            <span className="text-stone-500 text-xs hidden sm:inline">|</span>
            <span className="text-stone-300 text-xs font-medium truncate max-w-[280px] sm:max-w-md hidden sm:inline">
              <Tr>{film.title}</Tr>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={tr("Close video player")}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Canvas */}
        <div className="relative aspect-16/9 bg-black overflow-hidden group">
          <video
            ref={videoRef}
            src={film.videoUrl}
            poster={film.poster}
            autoPlay
            playsInline
            loop
            onTimeUpdate={handleTimeUpdate}
            onClick={togglePlay}
            className="w-full h-full object-cover cursor-pointer"
          />

          {/* Big Play/Pause Overlay indicator */}
          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer"
              aria-label={tr("Play video")}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#E9653B] text-white flex items-center justify-center shadow-xl hover:scale-105 transition-transform">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ml-1" />
              </div>
            </button>
          )}

          {/* Video Scrub Bar */}
          <div
            onClick={handleSeek}
            className="absolute bottom-12 left-0 right-0 h-2 bg-white/20 hover:h-3 transition-all cursor-pointer z-20"
          >
            <div
              className="h-full bg-[#E9653B] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Bottom Floating Controls */}
          <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between px-4 text-white z-10">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                className="p-1.5 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
                aria-label={tr(isPlaying ? 'Pause' : 'Play')}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                className="p-1.5 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
                aria-label={tr(isMuted ? 'Unmute' : 'Mute')}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-stone-400" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <span className="text-[11.5px] text-stone-300 font-mono hidden sm:inline">
                <Tr>4K UHD • 60 FPS Architectural Cut</Tr>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] px-2 py-0.5 rounded bg-white/10 text-stone-300 font-mono">
                <Tr>CGI Animation</Tr>
              </span>
              <button
                type="button"
                onClick={handleFullScreen}
                className="p-1.5 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
                aria-label={tr("Full screen")}
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Modal Bottom Context Panel */}
        <div className="p-4 sm:p-5 bg-[#121E1D] text-stone-300 border-t border-[#253937] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-['Josefin_Sans',sans-serif] text-[17px] sm:text-[19px] font-semibold text-white tracking-wide">
                <Tr>{film.title}</Tr>
              </h4>
              <p className="text-[13px] text-stone-400 mt-0.5 max-w-2xl">
                <Tr>{film.description}</Tr>
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href="mailto:hello@lsmedia.pro?subject=Inquiry%20about%20Architectural%20Commercial%20Film"
                className="px-4 py-2 rounded-[6px] bg-[#E9653B] hover:bg-[#D4542B] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
              >
                <Tr>Commission a Film</Tr>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-[6px] bg-white/10 hover:bg-white/15 text-stone-300 text-[12.5px] font-medium transition-colors cursor-pointer"
              >
                <Tr>Close</Tr>
              </button>
            </div>
          </div>

          {/* Quick Technical Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-[#253937] text-[12px]">
            {film.specs.map((spec, i) => (
              <div key={i} className="px-2.5 py-1.5 rounded bg-[#182928] border border-[#2D4543]">
                <span className="block text-[10.5px] text-stone-400 font-medium uppercase tracking-wider">
                  <Tr>{spec.label}</Tr>
                </span>
                <span className="font-mono text-stone-200 font-semibold"><Tr>{spec.val}</Tr></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
