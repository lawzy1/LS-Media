'use client';
import { Link } from '../../i18n/navigation';
import { toNextPath } from '../../data/mockStore';
import { Tr } from '../../components/ui/Tr';
import { media } from '../../lib/media';
import React, { useState, useRef } from 'react';
import { useMockStore } from '../../data/mockStore';
import { Button } from '../../components/ui/Button';
import { BrandRooflineMotif } from '../../components/ui/BrandRooflineMotif';
import { OurServicesGrid } from '../../components/home/OurServicesGrid';
import { PropertyMaterialsShowcase } from '../../components/home/PropertyMaterialsShowcase';
import { HowItWorksIllustrated } from '../../components/home/HowItWorksIllustrated';
import { ProjectBrochureModal } from '../../components/work/ProjectBrochureModal';
import { QuoteRequestDialog } from '../../components/work/QuoteRequestDialog';
import { HeroBackgroundVideo } from '../../components/home/HeroBackgroundVideo';
import { ApproachSlideshow } from '../../components/home/ApproachSlideshow';
import { FaqSection } from '../../components/home/FaqSection';
import { BeforeAfterEditorial } from '../../components/home/BeforeAfterEditorial';
import { Reveal } from '../../components/ui/Reveal';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../../data/projectsData';
import { BROCHURE_CONFIG } from '../../data/brochureData';

export const HomePage: React.FC = () => {
  const { setCurrentRoute, openQuoteModal } = useMockStore();

  // Project Brochure Modal State
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  // Quote Request Dialog State
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteProject, setQuoteProject] = useState<PortfolioProject | null>(null);

  const handleOpenBrochure = (project: PortfolioProject, triggerEl: HTMLElement | null) => {
    setSelectedProject(project);
    triggerElementRef.current = triggerEl;
    setIsBrochureOpen(true);
  };

  const handleCloseBrochure = () => {
    setIsBrochureOpen(false);
  };

  const handleOpenQuoteFromProject = (project: PortfolioProject) => {
    setQuoteProject(project);
    setIsQuoteOpen(true);
  };

  const handleOpenSampleProject = () => {
    const sample = PORTFOLIO_PROJECTS.find((p) => p.isSampleProject) || PORTFOLIO_PROJECTS[0];
    setSelectedProject(sample);
    setIsBrochureOpen(true);
  };

  const handleGetGeneralQuote = () => {
    openQuoteModal('General Quote / Full Portfolio');
  };

  return (
    <div className="font-sans text-[#253331] bg-[#FAF8F4] selection:bg-[#E9653B] selection:text-white">
      {/* 1. HERO BACKGROUND VIDEO / POSTER SECTION */}
      <HeroBackgroundVideo
        onGetQuote={handleGetGeneralQuote}
        onViewWork={() => {
          setCurrentRoute('/du-an');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 2. THE LS MEDIA APPROACH (3-SLIDE BROCHURE SLIDESHOW) */}
      <Reveal><ApproachSlideshow /></Reveal>

      {/* 3. OUR SERVICES (6 CARDS WITH PREVIEWS & BADGES) */}
      <Reveal><OurServicesGrid /></Reveal>

      {/* 3b. BEFORE / AFTER PROOF (dark editorial band) */}
      <BeforeAfterEditorial />

      {/* 4. PROPERTY MATERIALS & SOCIAL REELS (SYNCHRONIZED ADVERTISING SUITE) */}
      <Reveal><PropertyMaterialsShowcase onOpenSampleProject={handleOpenSampleProject} /></Reveal>

      {/* 5. HOW IT WORKS (ILLUSTRATED PROCESS) & SAMPLE PROJECT */}
      <Reveal><HowItWorksIllustrated onOpenSampleProject={handleOpenSampleProject} /></Reveal>

      {/* 6. CALL-TO-ACTION CARD MATCHING HOMEPAGE CARD STYLES */}
      <section className="py-16 sm:py-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="rounded-[12px] border border-[#E4DED5] bg-white p-8 sm:p-12 lg:p-14 text-center max-w-3xl mx-auto shadow-2xs">
            <h2 className="text-[#253331]">
              <Tr>Let’s work on your next project</Tr>
            </h2>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                
                href={toNextPath('/bang-gia')}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-[#E9653B] hover:bg-[#D4542B] text-white text-[15px] font-semibold rounded-[8px] transition-all cursor-pointer min-h-[46px] shadow-xs"
              >
                <Tr>View pricing</Tr>
              </Link>
              <a
                href={BROCHURE_CONFIG.pdfUrl || media('/assets/LS-Media-Company-Profile.pdf')}
                download="LS-Media-Company-Profile.pdf"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-[#FAF8F4] hover:bg-[#F2EDE5] text-[#253331] text-[15px] font-semibold rounded-[8px] border border-[#E4DED5] transition-all cursor-pointer min-h-[46px]"
              >
                <Tr>Download brochure</Tr>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS (FAQ) ACCORDION */}
      <Reveal><FaqSection /></Reveal>

      {/* GLOBAL PROJECT BROCHURE MODAL & QUOTE DIALOG */}
      <ProjectBrochureModal
        project={selectedProject}
        isOpen={isBrochureOpen}
        onClose={handleCloseBrochure}
        onGetQuote={handleOpenQuoteFromProject}
        triggerElementRef={triggerElementRef.current}
      />

      <QuoteRequestDialog
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        projectName={quoteProject?.title}
        categoryLabel={quoteProject?.categoryLabel}
      />
    </div>
  );
};
