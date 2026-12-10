'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Film } from 'lucide-react';

interface TourScene {
  id: string;
  title: string;
  tag: string;
  image: string;
  motionClass: string;
}

const TOUR_SCENES: TourScene[] = [
  {
    id: 'scene-1',
    title: 'Aerial Twilight Approach',
    tag: '4K Drone • Horizon Leveling',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85',
    motionClass: 'scale-105 translate-y-1',
  },
  {
    id: 'scene-2',
    title: 'Grand Living & Glass Pavilion',
    tag: 'Gimbal Walkthrough • HDR Grade',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85',
    motionClass: 'scale-110 -translate-x-2',
  },
  {
    id: 'scene-3',
    title: 'Minimalist Open Kitchen',
    tag: 'Interior Exposure Balancing',
    image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1800&q=85',
    motionClass: 'scale-105 translate-x-2',
  },
  {
    id: 'scene-4',
    title: 'Infinity Terrace & Sunset View',
    tag: 'Sky Stabilization • Cinematic 60fps',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=85',
    motionClass: 'scale-110 -translate-y-2',
  },
];

export const VideoEditingShowcase: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [aspectMode, setAspectMode] = useState<'16:9' | '9:16'>('16:9');
  
  const timerRef = useRef<number | null>(null);
  const DURATION_SECONDS = 20;

  // Real-time smooth playback simulation with scene sequencing
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const interval = 100; // ms
    const step = (interval / 1000) / DURATION_SECONDS * 100;

    timerRef.current = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          setIsPlaying(false);
          return 100;
        }

        // Determine scene based on current progress percentage
        const sceneIdx = Math.min(
          TOUR_SCENES.length - 1,
          Math.floor((next / 100) * TOUR_SCENES.length)
        );
        setCurrentSceneIndex(sceneIdx);
        return next;
      });
    }, interval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const togglePlay = () => {
    if (progress >= 100) {
      setProgress(0);
      setCurrentSceneIndex(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleRestart = () => {
    setProgress(0);
    setCurrentSceneIndex(0);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newProgress = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
    setProgress(newProgress);
    const sceneIdx = Math.min(
      TOUR_SCENES.length - 1,
      Math.floor((newProgress / 100) * TOUR_SCENES.length)
    );
    setCurrentSceneIndex(sceneIdx);
  };

  const currentScene = TOUR_SCENES[currentSceneIndex];
  const currentSeconds = Math.floor((progress / 100) * DURATION_SECONDS);
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full h-full bg-stone-950 flex flex-col justify-between overflow-hidden select-none group">
      {/* Top Bar with Mode Switcher & Timecode */}
      <div className="absolute top-0 inset-x-0 p-4 sm:p-5 flex items-center justify-between z-20 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md text-white text-xs font-mono">
            <Film className="w-3.5 h-3.5 text-[#E9653B]" />
            <span>4K 60fps &bull; Color Graded Walkthrough</span>
          </span>
        </div>

        {/* Aspect Ratio Switcher (16:9 Landscape vs 9:16 Social Reel) */}
        <div className="flex items-center gap-2">
          <div className="bg-black/50 backdrop-blur-md rounded-md p-0.5 border border-white/10 flex items-center">
            <button
              type="button"
              onClick={() => setAspectMode('16:9')}
              className={`px-2.5 py-0.5 text-xs font-mono rounded transition-colors cursor-pointer ${
                aspectMode === '16:9'
                  ? 'bg-[#E9653B] text-white font-semibold'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              16:9 Web
            </button>
            <button
              type="button"
              onClick={() => setAspectMode('9:16')}
              className={`px-2.5 py-0.5 text-xs font-mono rounded transition-colors cursor-pointer ${
                aspectMode === '9:16'
                  ? 'bg-[#E9653B] text-white font-semibold'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              9:16 Reel
            </button>
          </div>
        </div>
      </div>

      {/* Main Viewport Container */}
      <div className="relative flex-1 w-full h-full flex items-center justify-center overflow-hidden bg-black">
        {/* Frame Container honoring aspect mode */}
        <div
          className={`relative h-full overflow-hidden transition-all duration-500 flex items-center justify-center ${
            aspectMode === '9:16'
              ? 'aspect-9/16 max-w-[300px] border-x border-white/10 shadow-2xl'
              : 'w-full'
          }`}
        >
          {/* Smooth Scene Cross-Fades & Cinematic Motion */}
          {TOUR_SCENES.map((scene, idx) => {
            const isCurrent = idx === currentSceneIndex;
            return (
              <div
                key={scene.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <img loading="lazy" decoding="async"
                  src={scene.image}
                  alt={scene.title}
                  className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-out ${
                    isPlaying ? scene.motionClass : 'scale-100'
                  }`}
                />
              </div>
            );
          })}

          {/* Cinematic Lower-Thirds Overlay */}
          <div className="absolute bottom-16 left-4 sm:left-6 z-20 pointer-events-none transition-all duration-300">
            <div className="bg-black/65 backdrop-blur-md px-3.5 py-2 rounded border-l-2 border-[#E9653B] text-left">
              <span className="text-[10px] sm:text-xs text-[#E9653B] font-mono uppercase tracking-wider block font-semibold">
                {currentScene.tag}
              </span>
              <span className="text-xs sm:text-sm font-bold text-white block">
                {currentScene.title}
              </span>
            </div>
          </div>

          {/* Center Big Play Button (when paused) */}
          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play showreel"
              className="absolute z-30 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#E9653B]/90 hover:bg-[#E9653B] text-white flex items-center justify-center shadow-2xl backdrop-blur-xs transition-transform hover:scale-105 cursor-pointer"
            >
              <Play className="w-8 h-8 ml-1 fill-white" />
            </button>
          )}
        </div>
      </div>

      {/* Scrubber & Controls Bar (Bottom Overlay) */}
      <div className="relative z-30 bg-gradient-to-t from-black via-black/90 to-transparent pt-4 pb-3 px-4 sm:px-6">
        {/* Seek / Progress Bar */}
        <div
          onClick={handleSeek}
          className="w-full h-2 bg-white/20 hover:h-2.5 rounded-full mb-3 cursor-pointer relative overflow-hidden transition-all group/scrub"
          title="Click to seek"
        >
          <div
            className="h-full bg-[#E9653B] rounded-full relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-sm opacity-0 group-hover/scrub:opacity-100" />
          </div>
        </div>

        {/* Buttons Row */}
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              aria-label="Restart showreel"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Timecode indicator */}
            <span className="text-xs font-mono text-stone-300 ml-1">
              {formatTime(currentSeconds)} / {formatTime(DURATION_SECONDS)}
            </span>
          </div>

          <div className="text-xs text-stone-400 font-mono hidden sm:block">
            {isMuted ? 'Licensed Soundtrack Muted' : 'Audio Track Active'}
          </div>
        </div>
      </div>
    </div>
  );
};
