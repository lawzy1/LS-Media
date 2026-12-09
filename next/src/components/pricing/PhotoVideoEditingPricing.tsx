'use client';
import React from 'react';
import { Camera, Video, Compass, Sparkles, ArrowRight, CheckCircle2, Sliders, Layers, Eye, RefreshCw } from 'lucide-react';
import { useMockStore } from '../../data/mockStore';

export const PhotoVideoEditingPricing: React.FC = () => {
  const { navigateToContactWithContext } = useMockStore();

  const handleInquireService = (serviceName: string) => {
    navigateToContactWithContext({
      topic: `Photo & Video Volume Deal: ${serviceName}`,
      initialMessage: `Hello, we are interested in package volume pricing for: ${serviceName}. Please share your volume tiers and turnaround schedule.`,
    });
  };

  const handlePackageDealInquiry = () => {
    navigateToContactWithContext({
      topic: 'Photo & Video Volume Package Deal',
      initialMessage: 'Hello, we shoot regular real estate listings and would like to negotiate a customized package deal for Photo & Video editing based on our monthly volume.',
    });
  };

  const services = [
    {
      id: 'photo',
      name: 'Photo Editing',
      tag: 'Core Production',
      icon: Camera,
      badge: '24h Overnight Delivery',
      desc: 'High-volume HDR exposure blending, window pull balancing, vertical architectural alignment, color cast removal, and clean sky/lawn replacements.',
      highlights: [
        'Manual HDR & flash-ambient exposure blending',
        'Window pull with vibrant outdoor scenery',
        'Architectural perspective & distortion correction',
        'Item decluttering & fire in fireplace add-ons',
      ],
      rateNote: 'Volume tiers negotiated by weekly or monthly batch',
    },
    {
      id: 'photo-360',
      name: 'Photo 360°',
      tag: 'Virtual Tour',
      icon: Eye,
      badge: 'Matterport & Kuula Ready',
      desc: 'Seamless 360-degree panoramic photo stitching, tripod removal and nadir patch, HDR tone mapping, and contrast balancing for full 360° walkthrough tours.',
      highlights: [
        'Seamless equirectangular 360° stitching',
        'Tripod shadow & reflection removal',
        'Clean ceiling & nadir zenith patching',
        'Optimized for Matterport, Kuula, and 3DVista',
      ],
      rateNote: 'Priced per tour or discounted bundle with standard photo sets',
    },
    {
      id: 'video',
      name: 'Video Editing',
      tag: 'Walkthrough & Reels',
      icon: Video,
      badge: '16:9 + 9:16 Cuts',
      desc: 'Complete property video editing from raw camera and drone footage: clip selection, speed ramps, optical stabilization, color grading, licensed audio, and agent branding.',
      highlights: [
        'Interior & aerial drone footage stabilization',
        'Cinema-grade color grading & white balance',
        'Royalty-free commercial soundtrack sync',
        'Supplied in horizontal (16:9) & vertical (9:16) formats',
      ],
      rateNote: 'Tiered per listing or monthly video retainer',
    },
    {
      id: 'custom-video',
      name: 'Custom Video',
      tag: 'Bespoke Showcase',
      icon: Sparkles,
      badge: 'High-End Luxury',
      desc: 'Tailored cinematic narrative for luxury estates and developer flagship projects. Custom storyboard pacing, voiceover synchronization, sound design, and bespoke motion graphics.',
      highlights: [
        'Custom storyboard & narrative flow pacing',
        'High-end film grading & dynamic light flares',
        'Voiceover integration & multi-layer sound design',
        'Bespoke agent presentation & title typography',
      ],
      rateNote: 'Custom quote per project scope and footage volume',
    },
    {
      id: 'logo-animation',
      name: 'Video Logo Animation',
      tag: 'Branding Intro/Outro',
      icon: Sliders,
      badge: '2D & 3D Motion',
      desc: 'Professional 2D or 3D animated logo reveal for your agency or media brand. Perfect as an eye-catching video bumper (intro/outro) across all property listing videos.',
      highlights: [
        'Custom kinetic motion design matching your brand guide',
        'Sound FX & swoosh audio matching animation',
        'Exported with transparent alpha channel for easy overlay',
        '4K & Full-HD master files delivered',
      ],
      rateNote: 'One-off setup fee or complimentary with annual video contracts',
    },
    {
      id: 'floorplan-video',
      name: 'Floorplan Video',
      tag: 'Dynamic Motion Plan',
      icon: Compass,
      badge: 'Interactive Walkthrough',
      desc: 'Animated 2D or 3D floor plan video overlay tracing the visitor journey through the property. Synchronized room highlight callouts that match video footage in real time.',
      highlights: [
        'Animated motion path tracing room-to-room navigation',
        'Synchronized room label pulses as camera moves',
        'Seamless integration into property video reel',
        'Supports both 2D CAD and 3D isometric plans',
      ],
      rateNote: 'Deal theo từng gói & khối lượng dự án kết hợp',
    },
  ];

  return (
    <section className="space-y-8 pt-8 border-t border-[#E2E8E7]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] bg-[#F4F7F7] text-[#3E6665] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#E2E8E7]">
            <Camera className="w-3.5 h-3.5 text-[#E9653B]" />
            <span>Post-Production Suite</span>
          </div>
          <h2 className="font-['Josefin_Sans',sans-serif] text-[28px] sm:text-[34px] font-semibold text-[#193332] tracking-[-0.02em]">
            Photo &amp; video editing services
          </h2>
          <p className="text-[15px] text-[#3E6665] mt-1 max-w-2xl">
            Streamlined post-processing services for real estate photographers, media teams, and agency networks. Dedicated overnight capacity with volume-based contract flexibility.
          </p>
        </div>

        {/* Volume Deal Note Callout */}
        <div className="text-right shrink-0 bg-[#F4F7F7] p-3 rounded-[8px] border border-[#E2E8E7]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E9653B] block">
            Pricing Policy
          </span>
          <span className="text-[13px] font-medium text-[#193332]">
            Custom deals tailored by monthly volume &amp; bundles
          </span>
        </div>
      </div>

      {/* Services Grid (6 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((srv) => {
          const IconComponent = srv.icon;
          return (
            <div
              key={srv.id}
              className="rounded-[10px] border border-[#E2E8E7] bg-white p-6 flex flex-col justify-between hover:border-[#193332]/30 transition-all shadow-2xs group"
            >
              <div className="space-y-4">
                {/* Top badges */}
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-[8px] bg-[#F4F7F7] text-[#193332] flex items-center justify-center border border-[#E2E8E7] group-hover:bg-[#E9653B] group-hover:text-white transition-colors">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-[#F4F7F7] text-[#3E6665] border border-[#E2E8E7]">
                    {srv.tag}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[18px] font-bold text-[#193332]">
                    {srv.name}
                  </h3>
                  <span className="inline-block text-[11px] font-medium text-[#E9653B] mt-0.5">
                    {srv.badge}
                  </span>
                  <p className="text-[13px] text-[#3E6665] mt-2 leading-[1.55]">
                    {srv.desc}
                  </p>
                </div>

                {/* Highlights */}
                <div className="space-y-1.5 pt-3 border-t border-[#E2E8E7] text-[12.5px] text-[#3E6665]">
                  {srv.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E9653B] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Rate & CTA */}
              <div className="pt-5 mt-5 border-t border-[#E2E8E7] space-y-3">
                <div className="bg-[#F9FBFA] p-2.5 rounded-[6px] border border-[#E2E8E7]/60">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#3E6665] block">
                    Đơn giá / Rate:
                  </span>
                  <span className="text-[13px] font-semibold text-[#193332]">
                    Liên hệ theo khối lượng (Deal theo từng gói)
                  </span>
                  <p className="text-[11px] text-[#3E6665] mt-0.5 italic">
                    {srv.rateNote}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleInquireService(srv.name)}
                  className="w-full py-2.5 rounded-[6px] bg-[#F4F7F7] hover:bg-[#193332] text-[#193332] hover:text-white text-[13px] font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Inquire volume deal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Retainer & Partnership Callout */}
      <div className="rounded-[10px] bg-[#F4F7F7] border border-[#E2E8E7] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1 max-w-xl">
          <h4 className="font-['Josefin_Sans',sans-serif] text-[17px] font-semibold text-[#193332]">
            Need a consolidated Photo + Video + Floorplan monthly package?
          </h4>
          <p className="text-[13.5px] text-[#3E6665] leading-[1.5]">
            Most media agencies bundle photography retouching, social reels, and floor plans into a unified per-property fee. We build custom SLA rate cards tailored to your shooting volume.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePackageDealInquiry}
          className="shrink-0 px-5 py-3 rounded-[8px] bg-[#193332] hover:bg-[#234543] text-white text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          Discuss consolidated package
        </button>
      </div>
    </section>
  );
};
