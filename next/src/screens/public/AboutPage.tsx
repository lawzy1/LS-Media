'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../../components/ui/Tr';
import React from 'react';
import { motion } from 'motion/react';
import { useMockStore } from '../../data/mockStore';
import { Mail, Users } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';

interface Milestone {
  year: string;
  title: string;
  description: string;
  image?: {
    url: string;
    caption: string;
  };
  isHighlight?: boolean;
}

const TIMELINE_MILESTONES: Milestone[] = [
  {
    year: '2020',
    title: 'Where It All Began',
    description:
      'The COVID-19 pandemic brought much of the world to a standstill. For us, it became a turning point. We decided to look beyond our home market and seriously pursue opportunities in Europe. What began as a challenging time became the start of a much bigger journey.',
    image: {
      url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
      caption: 'Early beginnings — turning global challenges into new international horizons',
    },
  },
  {
    year: '2021–2022',
    title: 'Our First Steps into the Netherlands & Belgium',
    description:
      'We began working with clients in the Netherlands and Belgium, building relationships and learning what real estate professionals needed from their visual production partners. Project by project, we found our place in the European market.',
  },
  {
    year: '2023',
    title: 'Growing Through Word of Mouth',
    description:
      'Before we had even invested in marketing, our clients were already recommending us to others in the industry. Demand grew faster than we expected, and we expanded our team to keep up. It was an exciting challenge, and a sign that we were heading in the right direction.',
    image: {
      url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
      caption: 'Word-of-mouth growth and team expansion across the European market',
    },
  },
  {
    year: '2024',
    title: 'A Bigger Team, A Bigger Vision',
    description:
      'Our production team continued to grow, and we moved into a larger office to support the next stage of our business. We also began exploring and developing architectural animation and video rendering, expanding what we could offer beyond still images.',
    image: {
      url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=85',
      caption: 'Larger production studio and expanding into architectural animation and video rendering',
    },
  },
  {
    year: '2025',
    title: 'A New Chapter in Spain',
    description: `We established LS Media Innovations SL in Spain, bringing our experience in property visualisation to the Costa Blanca's growing international property market.
We saw an opportunity to bring our experience in property visualisation to a growing market of holiday homes, new developments and Mediterranean living lifestyle.

Under the same ownership, our studio in Spain and production hub in Vietnam work as one team, combining direct European client support with experienced visual production.
Our goal remains the same: to build lasting partnerships through reliable service, quality work and attention to every detail.`,
  },
];

export const AboutPage: React.FC = () => {
  const { tr } = useLanguage();
  const { navigateToContactWithContext } = useMockStore();

  const handleContactThomas = () => {
    navigateToContactWithContext({
      recipient: 'thomas',
      topic: 'Project enquiry for Thomas (Co-Founder & Business Director)',
      initialMessage:
        'Hi Thomas,\n\nI would like to discuss a project enquiry / partnership with LS Media.',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactLin = () => {
    navigateToContactWithContext({
      recipient: 'lin',
      topic: 'Design inquiry for Lin (Co-Founder & Head of Creative team)',
      initialMessage:
        'Hi Lin,\n\nI would like to discuss interior concepts, styling, and custom design requirements.',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAF8F4] text-[#253331] min-h-screen">
      {/* 1. Shared PageHeader with approved Title & Subtitle */}
      <PageHeader
        title={tr("About Us")}
        subtitle="From creating spaces to bringing properties to life."
      />

      {/* 2. Preview Image */}
      <section className="pt-8 sm:pt-10 pb-10 sm:pb-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-[10px] overflow-hidden bg-[#F2EDE5] border border-[#E4DED5] aspect-16/9 sm:aspect-21/9 shadow-xs">
            <img loading="lazy" decoding="async"
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85"
              alt={tr("Hands-on interior design and spatial construction craftsmanship")}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thin divider within content container */}
          <div className="border-b border-[#E4DED5] pt-12 sm:pt-16" />
        </div>
      </section>

      {/* 2. OUR JOURNEY (Timeline) */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12 sm:mb-16">
            <h2 className="font-['Josefin_Sans',sans-serif] text-[28px] sm:text-[36px] font-semibold text-[#253331] tracking-[-0.02em]">
              <Tr>How we got here.</Tr>
            </h2>
          </div>

          {/* Vertical Timeline: Clean 3-Column Layout (Year column | Thin line with dot | Content) */}
          <div className="max-w-4xl">
            {TIMELINE_MILESTONES.map((milestone, idx) => {
              const isLast = idx === TIMELINE_MILESTONES.length - 1;
              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="flex items-stretch group"
                >
                  {/* Left Column: Year label clearly aligned in its own vertical column */}
                  <div className="w-24 sm:w-36 md:w-44 shrink-0 text-right pr-4 sm:pr-8 md:pr-10 pt-0.5 select-none">
                    <span className="font-['Josefin_Sans',sans-serif] text-[18px] sm:text-[22px] md:text-[24px] font-bold text-[#253331] tracking-tight block">
                      <Tr>{milestone.year}</Tr>
                    </span>
                  </div>

                  {/* Middle Column: Thin vertical line + Small green dot neatly on the line */}
                  <div className="relative flex flex-col items-center shrink-0 w-6 sm:w-8">
                    {/* Thin vertical line beside the years */}
                    <div
                      className={`absolute top-0 w-[1.5px] bg-[#E4DED5] ${
                        isLast ? 'h-4' : 'bottom-0'
                      }`}
                      aria-hidden="true"
                    />

                    {/* Small green circular marker placed neatly on the line */}
                    <div
                      className="relative z-10 mt-1.5 sm:mt-2 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#3E6665] ring-4 ring-[#FAF8F4]"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Right Column: Content blocks with generous breathing space */}
                  <div className="flex-1 min-w-0 pl-4 sm:pr-2 sm:pl-8 md:pl-10 pb-12 sm:pb-16">
                    <div className="space-y-3 max-w-2xl">
                      <h3 className="font-['Josefin_Sans',sans-serif] text-[20px] sm:text-[22px] font-semibold text-[#253331] leading-snug">
                        <Tr>{milestone.title}</Tr>
                      </h3>

                      <div className="space-y-3">
                        {milestone.description.split('\n\n').map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-[15px] sm:text-[16px] text-[#5E6461] leading-[1.7]"
                          >
                            <Tr>{para}</Tr>
                          </p>
                        ))}
                      </div>

                      {/* Authentic photo at key milestones */}
                      {milestone.image && (
                        <div className="pt-2">
                          <div className="rounded-[8px] overflow-hidden border border-[#E4DED5] bg-[#F2EDE5] aspect-16/9 max-w-lg shadow-2xs">
                            <img decoding="async"
                              src={milestone.image.url}
                              alt={tr(milestone.image.caption as string)}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          </div>
                          <span className="text-[12px] text-[#5E6461] mt-1.5 block">
                            <Tr>{milestone.image.caption}</Tr>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Thin divider within content container */}
          <div className="border-b border-[#E4DED5] pt-14 sm:pt-20" />
        </div>
      </section>

      {/* 3. PHẦN GIỚI THIỆU ĐỘI NGŨ VÀ LIÊN HỆ (One team) */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          {/* Main Section Header */}
          <div className="max-w-3xl space-y-3">
            <h2 className="font-['Josefin_Sans',sans-serif] text-[28px] sm:text-[36px] font-semibold text-[#253331] tracking-[-0.02em] leading-[1.25]">
              <Tr>One team. From your brief to the final visuals.</Tr>
            </h2>
          </div>

          {/* Sub-part 1: Your contacts at LS Media */}
          <div className="space-y-6">
            <div className="max-w-2xl space-y-1.5">
              <h3 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[26px] font-semibold text-[#253331] tracking-[-0.015em]">
                <Tr>Your contacts at LS Media</Tr>
              </h3>
              <p className="text-[15px] sm:text-[16px] text-[#5E6461] leading-[1.65]">
                <Tr>The people to speak to about your project, our services and your design requirements.</Tr>
              </p>
            </div>

            {/* Two balanced horizontal cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {/* Card 1: Thomas */}
              <div className="bg-white rounded-[10px] border border-[#E4DED5] p-6 sm:p-8 flex flex-col justify-between shadow-2xs">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[24px] font-bold text-[#253331]">
                      <Tr>Thomas</Tr>
                    </h4>
                    <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#3E6665] block mt-0.5">
                      <Tr>Co-Founder &amp; Business Director</Tr>
                    </span>
                  </div>
                  <p className="text-[14.5px] sm:text-[15px] text-[#5E6461] leading-[1.65]">
                    <Tr>Oversees the business and works with clients on project enquiries, partnerships and long-term collaboration.</Tr>
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-[#E4DED5]/60">
                  <button
                    type="button"
                    onClick={handleContactThomas}
                    className="px-5 py-2.5 rounded-full border border-[#3E6665] text-[#3E6665] hover:bg-[#3E6665] hover:text-white transition-all cursor-pointer inline-flex items-center gap-2 text-[13.5px] font-semibold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span><Tr>Contact Thomas</Tr></span>
                  </button>
                </div>
              </div>

              {/* Card 2: Lin */}
              <div className="bg-white rounded-[10px] border border-[#E4DED5] p-6 sm:p-8 flex flex-col justify-between shadow-2xs">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-['Josefin_Sans',sans-serif] text-[22px] sm:text-[24px] font-bold text-[#253331]">
                      <Tr>Lin</Tr>
                    </h4>
                    <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#3E6665] block mt-0.5">
                      <Tr>Co-Founder &amp; Head of Creative team</Tr>
                    </span>
                  </div>
                  <p className="text-[14.5px] sm:text-[15px] text-[#5E6461] leading-[1.65]">
                    <Tr>Your contact for interior concepts, styling and custom design requirements.</Tr>
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-[#E4DED5]/60">
                  <button
                    type="button"
                    onClick={handleContactLin}
                    className="px-5 py-2.5 rounded-full border border-[#3E6665] text-[#3E6665] hover:bg-[#3E6665] hover:text-white transition-all cursor-pointer inline-flex items-center gap-2 text-[13.5px] font-semibold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span><Tr>Contact Lin</Tr></span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sub-part 2: Production Hub Vietnam */}
          <div className="space-y-6 pt-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#F2EDE5] text-[#3E6665] text-[11px] font-semibold uppercase tracking-wider border border-[#E4DED5]">
                <Tr>OUR PRODUCTION HUB · VIETNAM</Tr>
              </div>
              <h3 className="font-['Josefin_Sans',sans-serif] text-[24px] sm:text-[28px] font-semibold text-[#253331] tracking-[-0.015em]">
                <Tr>The team behind your visuals.</Tr>
              </h3>
              <p className="text-[15px] sm:text-[16px] text-[#5E6461] leading-[1.7]">
                <Tr>Our in-house team at TL Concepts brings together 3D artists and photo and video editors. Under the same ownership as LS Media, we work as one team across Spain and Vietnam.</Tr>
              </p>
            </div>

            {/* Dedicated Team Photography Slot */}
            <div className="rounded-[10px] overflow-hidden border border-[#E4DED5] bg-[#F2EDE5] shadow-xs">
              <div className="aspect-16/9 sm:aspect-21/9 relative flex flex-col items-center justify-center p-8 text-center">
                <div className="max-w-md space-y-3">
                  <div className="w-12 h-12 rounded-full bg-white/80 border border-[#E4DED5] flex items-center justify-center mx-auto text-[#3E6665] shadow-2xs">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-['Josefin_Sans',sans-serif] text-[16px] sm:text-[17px] font-semibold text-[#253331] block">
                      <Tr>TL Concepts Production Hub · Vietnam</Tr>
                    </span>
                    <p className="text-[13px] text-[#5E6461] leading-relaxed">
                      <Tr>3D Rendering Artists &amp; Visual Media Editors</Tr>
                    </p>
                  </div>
                  <span className="inline-block text-[11.5px] text-[#5E6461] bg-white/70 px-3 py-1 rounded-full border border-[#E4DED5]">
                    <Tr>Slot reserved for authentic collective team photography</Tr>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
