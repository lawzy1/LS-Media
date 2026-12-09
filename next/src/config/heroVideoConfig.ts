import { media } from '../lib/media';
/**
 * LS Media - Hero Video & Poster Configuration
 * 
 * Instructions:
 * - When you have the LS Media project video file, place it in `/public/assets/` or provide a direct URL,
 *   then set `videoUrl` below (e.g., media('/assets/ls-media-hero.mp4') or 'https://...').
 * - Per studio guidelines: if no video URL is provided, the hero seamlessly displays the high-res
 *   architectural poster image with zero layout shift or performance penalty.
 * - Supports separate desktop and mobile video sources if desired.
 */

export interface HeroVideoConfig {
  /** Video URL for desktop (16:9 or wide architectural clip, 12-18s) */
  videoUrl?: string;
  /** Optional dedicated mobile video URL (e.g. 9:16 or vertically cropped) */
  videoUrlMobile?: string;
  /** High-resolution architectural poster image (displayed immediately while loading or when video is absent) */
  posterImage: string;
  /** Fallback focal point for desktop cropping (preserves architectural subject) */
  desktopFocalPoint: string;
  /** Fallback focal point for mobile cropping */
  mobileFocalPoint: string;
  /** Video playback speed (1.0 = normal, 0.85 = slow architectural glide) */
  playbackRate: number;
}

export const HERO_VIDEO_CONFIG: HeroVideoConfig = {
  // Static cover photo requested by user (video removed)
  videoUrl: undefined, 
  videoUrlMobile: undefined,
  
  // High-resolution architectural cover image
  posterImage: media('/assets/Cover.png'),
  
  // Optical focal point coordinates to keep the architectural living space and materials centered
  desktopFocalPoint: 'center 45%',
  mobileFocalPoint: 'center 45%',
  
  // Cinematic slow camera movement
  playbackRate: 0.9,
};
