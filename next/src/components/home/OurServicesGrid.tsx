'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Link } from '../../i18n/navigation';
import { Tr } from '../ui/Tr';
import { media } from '../../lib/media';
import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { useMockStore } from '../../data/mockStore';

interface ServiceCardData {
  id: string;
  name: string;
  sectionId: string;
  shortDesc: string;
  image: string;
  hasPlayOverlay?: boolean;
  isComingSoon?: boolean;
}

const EXACT_SERVICE_ASSETS: Record<string, string[]> = {
  'photo-video-editing': [
    media('/assets/Photo video editing.jpg'),
    media('/assets/Photo video editing.png'),
    media('/assets/Photo & video editing.jpg'),
  ],
  '3d-rendering': [
    media('/assets/3D Rendering.jpg'),
    media('/assets/3D rendering.jpg'),
    media('/assets/3d-rendering.jpg'),
  ],
  'architectural-animation-video': [
    media('/assets/Architectural animation Video_.jpg'),
    media('/assets/Architectural animation video.jpg'),
    media('/assets/Architectural animation Video.jpg'),
  ],
  'floorplan': [
    media('/assets/Floorplan.jpg'),
    media('/assets/Floor plan.jpg'),
    media('/assets/floorplan.jpg'),
  ],
  'interior-design-styling': [
    media('/assets/Interior design.png'),
    media('/assets/Interior design.jpg'),
    media('/assets/Interior design- Home styling.jpg'),
  ],
  'photo-videography': [
    media('/assets/Photo video graphy_.png'),
    media('/assets/Photo video graphy_.jpg'),
    media('/assets/Photo & videography.jpg'),
  ],
};

const ServiceThumbnail: React.FC<{ service: ServiceCardData; className?: string }> = ({
  service,
  className = 'w-full h-full object-cover',
}) => {
  const { tr } = useLanguage();
  const [srcIndex, setSrcIndex] = React.useState(0);
  const safeName = service.name.replace(/[/\\?%*:|"<>]/g, '-');
  const encodedName = encodeURIComponent(service.name);
  const candidates = [
    ...(EXACT_SERVICE_ASSETS[service.id] || []),
    media(`/assets/services/${service.id}.jpg`),
    media(`/assets/services/${service.id}.png`),
    media(`/assets/services/${service.id}.webp`),
    media(`/assets/services/${safeName}.jpg`),
    media(`/assets/services/${safeName}.png`),
    media(`/assets/services/${encodedName}.jpg`),
    media(`/assets/services/${encodedName}.png`),
    media(`/assets/services/${service.name}.jpg`),
    media(`/assets/services/${service.name}.png`),
    media(`/assets/${service.id}.jpg`),
    media(`/assets/${service.id}.png`),
    media(`/assets/${safeName}.jpg`),
    media(`/assets/${safeName}.png`),
    media(`/assets/${encodedName}.jpg`),
    media(`/assets/${service.name}.jpg`),
    service.image,
  ];

  return (
    <img decoding="async"
      src={candidates[srcIndex] || service.image}
      alt={tr(service.name)}
      loading="lazy"
      onError={() => {
        if (srcIndex < candidates.length - 1) {
          setSrcIndex((prev) => prev + 1);
        }
      }}
      className={className}
    />
  );
};

export const OurServicesGrid: React.FC = () => {
  const { navigateToServiceSection } = useMockStore();

  const services: ServiceCardData[] = [
    {
      id: 'photo-video-editing',
      name: 'Photo & video editing',
      sectionId: 'photo-video-editing',
      shortDesc: 'High-volume HDR blending, window pull balancing, cinematic walkthroughs, and vertical reels.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      hasPlayOverlay: true,
      isComingSoon: false,
    },
    {
      id: '3d-rendering',
      name: '3D rendering',
      sectionId: '3d-rendering',
      shortDesc: 'Photorealistic architectural exterior and interior visualizations created directly from your plans.',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
      isComingSoon: false,
    },
    {
      id: 'architectural-animation-video',
      name: 'Architectural animation video',
      sectionId: 'architectural-animation',
      shortDesc: 'Smooth 3D motion walkthroughs, drone flythroughs, and engaging social reels.',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      hasPlayOverlay: true,
      isComingSoon: false,
    },
    {
      id: 'floorplan',
      name: 'Floorplan',
      sectionId: 'floor-plans',
      shortDesc: 'Clear 2D and 3D floor plans with dimensions and flow, redrawn from sketches or CAD.',
      image: 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=1200&q=85',
      isComingSoon: true,
    },
    {
      id: 'interior-design-styling',
      name: 'Interior design/ Home styling',
      sectionId: 'interior-styling',
      shortDesc: 'Curated moodboards, furniture palettes, material textures, and room styling advice.',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
      isComingSoon: true,
    },
    {
      id: 'photo-videography',
      name: 'Photo & videography',
      sectionId: 'photo-videography',
      shortDesc: 'On-site professional architectural photography and drone video for developments.',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
      isComingSoon: true,
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F4] border-b border-[#E4DED5]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Header: Title on Left, Subtitle on Right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-3 border-b border-[#E4DED5] pb-6">
          <div>
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.15]">
              <Tr>Our services</Tr>
            </h2>
          </div>
          <p className="text-base sm:text-[17px] text-[#5E6461] font-normal leading-[1.6]">
            <Tr>Visuals that bring properties to life.</Tr>
          </p>
        </div>

        {/* Balanced 6-Card Grid: Each links directly to /dich-vu and scrolls to the specific service section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {services.map((service) => {
            if (service.isComingSoon) {
              return (
                <Link
                  key={service.id}
                  href={`/services#${service.sectionId}`}
                  className="group cursor-pointer flex flex-col bg-white rounded-[10px] border border-[#E4DED5] hover:border-[#3E6665]/40 overflow-hidden shadow-2xs hover:shadow-xs transition-all duration-300"
                >
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#F2EDE5]">
                    <ServiceThumbnail
                      service={service}
                      className="w-full h-full object-cover blur-[1px] scale-[1.02] brightness-90 group-hover:scale-[1.04] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/15">
                      <span className="px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-sm text-[#253331] text-[13px] font-semibold shadow-xs">
                        <Tr>Coming soon</Tr>
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="text-[20px] sm:text-[21px] font-semibold text-[#253331] group-hover:text-[#3E6665] transition-colors leading-[1.25] tracking-[-0.015em] mb-1.5">
                        <Tr>{service.name}</Tr>
                      </h3>
                      <p className="text-[14px] text-[#5E6461] font-normal leading-[1.6]">
                        <Tr>{service.shortDesc}</Tr>
                      </p>
                    </div>
                    <div className="mt-5 pt-3.5 border-t border-[#E4DED5] flex items-center justify-between text-[13px] text-[#3E6665] font-semibold">
                      <span><Tr>View in services</Tr></span>
                      <ArrowRight className="w-4 h-4 text-[#3E6665] transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              );
            }

            return (
              <Link
                key={service.id}
                href={`/services#${service.sectionId}`}
                className="group cursor-pointer flex flex-col bg-white rounded-[10px] border border-[#E4DED5] hover:border-[#3E6665]/50 overflow-hidden transition-all duration-300 shadow-2xs hover:shadow-sm"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#F2EDE5]">
                  <ServiceThumbnail
                    service={service}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {service.hasPlayOverlay && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-white/95 text-[#253331] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5 text-[#253331]" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-[20px] sm:text-[21px] font-semibold text-[#253331] group-hover:text-[#E9653B] transition-colors leading-[1.25] tracking-[-0.015em] mb-2">
                      <Tr>{service.name}</Tr>
                    </h3>
                    <p className="text-[14.5px] text-[#5E6461] font-normal leading-[1.6]">
                      <Tr>{service.shortDesc}</Tr>
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-[#E4DED5] flex items-center gap-1.5 text-[13.5px] font-semibold text-[#253331] group-hover:text-[#E9653B] transition-colors">
                    <span><Tr>Explore service</Tr></span>
                    <ArrowRight className="w-4 h-4 text-[#3E6665] transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
