'use client';
import { useLanguage } from '../../context/LanguageContext';
import { Tr } from '../../components/ui/Tr';
import React, { useState, useEffect, useRef } from 'react';
import { useMockStore } from '../../data/mockStore';
import {
  BROCHURE_CONFIG,
  BROCHURE_SERVICES,
  BROCHURE_PROJECTS,
  BROCHURE_QUALITY,
  BROCHURE_STEPS,
  BrochureProject,
} from '../../data/brochureData';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../../data/projectsData';
import { BrochureLightbox } from '../../components/brochure/BrochureLightbox';
import { BeforeAfterComparison } from '../../components/brochure/BeforeAfterComparison';
import { ProjectBrochureModal } from '../../components/work/ProjectBrochureModal';
import {
  BookOpen,
  ChevronRight,
  ArrowRight,
  ArrowDown,
  Layers,
  Sparkles,
  CheckCircle2,
  Mail,
  FileDown,
  ExternalLink,
  Menu,
  X,
  Compass,
  Filter,
} from 'lucide-react';

export const COMPANY_PROFILE_TOC = [
  { id: 'overview', number: '01', label: 'Company Overview' },
  { id: 'about', number: '02', label: 'About LS Media' },
  { id: 'services', number: '03', label: 'Services & Capabilities' },
  { id: 'portfolio', number: '04', label: 'Company Portfolio' },
  { id: 'quality', number: '05', label: 'Quality & Craftsmanship' },
  { id: 'how-we-work', number: '06', label: 'Production Process' },
  { id: 'contact', number: '07', label: "Let's Work Together" },
];

export const CompanyProfilePage: React.FC = () => {
  const { tr } = useLanguage();
  const { setCurrentRoute, navigateToContactWithContext, navigateToServiceSection } = useMockStore();

  const [activeSection, setActiveSection] = useState<string>('overview');
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);
  const [selectedBrochureProject, setSelectedBrochureProject] = useState<BrochureProject | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [requestPdfModalOpen, setRequestPdfModalOpen] = useState<boolean>(false);
  const [pdfEmail, setPdfEmail] = useState<string>('');
  const [pdfRequestedSubmitted, setPdfRequestedSubmitted] = useState<boolean>(false);

  // Portfolio filter states
  const [portfolioCategory, setPortfolioCategory] = useState<string>('all');
  const [activePortfolioDetailProject, setActivePortfolioDetailProject] = useState<PortfolioProject | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false);

  // Scrollspy to detect active section as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      for (let i = COMPANY_PROFILE_TOC.length - 1; i >= 0; i--) {
        const item = COMPANY_PROFILE_TOC[i];
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
      setMobileTocOpen(false);
    }
  };

  const openProjectGallery = (project: BrochureProject) => {
    setSelectedBrochureProject(project);
    setLightboxOpen(true);
  };

  const openFullPortfolioModal = (project: PortfolioProject) => {
    setActivePortfolioDetailProject(project);
    setIsDetailModalOpen(true);
  };

  const handleRequestQuote = () => {
    navigateToContactWithContext({
      topic: 'Company Profile Quote Request',
      initialMessage: 'I reviewed the LS Media company profile and would like to request a quote for our upcoming real estate project.',
    });
  };

  const handlePdfSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfEmail) return;
    setPdfRequestedSubmitted(true);
    setTimeout(() => {
      setRequestPdfModalOpen(false);
      setPdfRequestedSubmitted(false);
      setPdfEmail('');
    }, 2400);
  };

  const filteredProjects = portfolioCategory === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.category === portfolioCategory);

  const portfolioCategories = [
    { id: 'all', label: 'All projects' },
    { id: '3d_exterior', label: '3D Exterior' },
    { id: '3d_interior', label: '3D Interior' },
    { id: 'photo_retouch', label: 'Photo Editing' },
    { id: 'virtual_staging', label: 'Virtual Staging' },
    { id: 'floorplans', label: 'Floor Plans' },
  ];

  return (
    <div className="text-[#253331] bg-[#FAF8F4] min-h-screen">
      {/* Mobile Sticky Table of Contents bar */}
      <div className="lg:hidden sticky top-16 z-30 bg-[#FAF8F4]/92 backdrop-blur-[12px] border-b border-[#E4DED5] px-4 py-2.5 flex items-center justify-between shadow-xs">
        <button
          type="button"
          onClick={() => setMobileTocOpen(!mobileTocOpen)}
          className="flex items-center gap-2 text-[14px] font-semibold text-[#253331] cursor-pointer"
          aria-expanded={mobileTocOpen}
        >
          <BookOpen className="w-4 h-4 text-[#E9653B]" />
          <span><Tr>Profile:</Tr></span>
          <span className="text-[#E9653B] font-medium text-[13px] truncate max-w-[180px]">
            <Tr>{COMPANY_PROFILE_TOC.find((t) => t.id === activeSection)?.label}</Tr>
          </span>
          <ChevronRight
            className={`w-4 h-4 text-[#5E6461] transition-transform ${mobileTocOpen ? 'rotate-90' : ''}`}
          />
        </button>

        <button
          type="button"
          onClick={handleRequestQuote}
          className="text-[12px] font-semibold text-white px-3 py-1 rounded-[6px] bg-[#E9653B] hover:bg-[#D4542B] transition-colors cursor-pointer"
        >
          <Tr>Get quote</Tr>
        </button>
      </div>

      {/* Mobile TOC Dropdown Menu */}
      {mobileTocOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[108px] z-30 bg-[#FAF8F4] border-b border-[#E4DED5] shadow-lg p-4 space-y-1 animate-in fade-in duration-150">
          <div className="text-[11px] font-bold text-[#5E6461] uppercase tracking-wider mb-2 px-2">
            <Tr>Company Profile Index</Tr>
          </div>
          {COMPANY_PROFILE_TOC.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-[6px] text-[14px] flex items-center justify-between cursor-pointer ${
                activeSection === item.id
                  ? 'bg-[#E9653B]/10 text-[#E9653B] font-semibold'
                  : 'text-[#253331] hover:bg-[#F2EDE5]'
              }`}
            >
              <span>
                <Tr>{item.number}</Tr>. <Tr>{item.label}</Tr>
              </span>
              {activeSection === item.id && <ChevronRight className="w-4 h-4 text-[#E9653B]" />}
            </button>
          ))}
          <div className="pt-3 border-t border-[#E4DED5] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setCurrentRoute('/pricing/price')}
              className="text-[13px] text-[#3E6665] hover:text-[#253331] font-medium"
            >
              <Tr>View pricing list &rarr;</Tr>
            </button>
            {BROCHURE_CONFIG.pdfUrl ? (
              <a
                href={BROCHURE_CONFIG.pdfUrl}
                download
                className="text-[13px] text-[#E9653B] font-semibold inline-flex items-center gap-1"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span><Tr>PDF Profile</Tr></span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileTocOpen(false);
                  setRequestPdfModalOpen(true);
                }}
                className="text-[12px] text-[#E9653B] font-semibold"
              >
                <Tr>Request PDF profile</Tr>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Two-Column Layout (Desktop) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* LEFT COLUMN: Sticky Sidebar Table of Contents */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 space-y-4 no-print">
            <div className="bg-white rounded-[10px] border border-[#E4DED5] p-5 shadow-xs max-h-[calc(100vh-120px)] overflow-y-auto">
              <div className="flex items-center gap-2 pb-3.5 border-b border-[#E4DED5] font-semibold text-[13.5px] text-[#253331]">
                <BookOpen className="w-4 h-4 text-[#E9653B]" />
                <span><Tr>Company profile index</Tr></span>
              </div>

              {/* Navigation Items */}
              <nav className="space-y-1 pt-3 text-[13.5px]">
                {COMPANY_PROFILE_TOC.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-[6px] transition-all flex items-center justify-between cursor-pointer ${
                        isActive
                          ? 'bg-[#E9653B]/10 text-[#E9653B] font-semibold'
                          : 'text-[#5E6461] hover:bg-[#F2EDE5] hover:text-[#253331] font-normal'
                      }`}
                    >
                      <span className="truncate">
                        <span className="font-mono text-[12px] opacity-75 mr-1.5"><Tr>{item.number}</Tr>.</span>
                        <Tr>{item.label}</Tr>
                      </span>
                      {isActive && <ChevronRight className="w-3.5 h-3.5 text-[#E9653B] shrink-0 ml-1" />}
                    </button>
                  );
                })}
              </nav>

              {/* Sidebar Footer Links */}
              <div className="pt-4 mt-4 border-t border-[#E4DED5] space-y-2.5">
                <button
                  type="button"
                  onClick={() => setCurrentRoute('/pricing/price')}
                  className="w-full text-left text-[13px] text-[#3E6665] hover:text-[#253331] font-medium flex items-center justify-between group cursor-pointer"
                >
                  <span><Tr>Explore price list</Tr></span>
                  <span className="text-[#E9653B] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                </button>

                {BROCHURE_CONFIG.pdfUrl ? (
                  <a
                    href={BROCHURE_CONFIG.pdfUrl}
                    download
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-[6px] bg-[#F2EDE5] hover:bg-[#E4DED5] text-[#253331] text-[12.5px] font-semibold border border-[#E4DED5] transition-colors"
                  >
                    <FileDown className="w-3.5 h-3.5 text-[#E9653B]" />
                    <span><Tr>Download profile (PDF)</Tr></span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRequestPdfModalOpen(true)}
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-[6px] bg-[#F2EDE5] hover:bg-[#E4DED5] text-[#3E6665] hover:text-[#253331] text-[12.5px] font-medium border border-[#E4DED5] transition-colors cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5 text-[#E9653B]" />
                    <span><Tr>Request company profile PDF</Tr></span>
                  </button>
                )}
              </div>
            </div>

            {/* Hub Badges in Sidebar */}
            <div className="bg-white rounded-[10px] border border-[#E4DED5] p-4 shadow-xs text-[12px] space-y-2 text-[#5E6461]">
              <div className="flex items-center justify-between">
                <span><Tr>Client management:</Tr></span>
                <strong className="text-[#253331]"><Tr>Spain (Europe)</Tr></strong>
              </div>
              <div className="flex items-center justify-between">
                <span><Tr>Production studio:</Tr></span>
                <strong className="text-[#253331]"><Tr>Vietnam</Tr></strong>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Continuous Scrolling Company Profile Content */}
          <main className="lg:col-span-8 xl:col-span-9 bg-white rounded-[10px] border border-[#E4DED5] p-6 sm:p-10 lg:p-12 shadow-xs space-y-16 sm:space-y-20">
            {/* SECTION 01 — OVERVIEW / COVER */}
            <section id="overview" className="scroll-mt-24 sm:scroll-mt-28 space-y-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-[4px] bg-[#E9653B]/10 text-[#E9653B] text-[11px] font-semibold uppercase tracking-wider">
                  <Tr>01. Overview</Tr>
                </div>
                <h1 className="font-['Josefin_Sans',sans-serif] text-[32px] sm:text-[40px] lg:text-[44px] font-semibold text-[#253331] tracking-[-0.025em] leading-[1.15]">
                  <Tr>LS Media &bull; Company Profile &amp; Portfolio</Tr>
                </h1>
                <p className="text-[16px] sm:text-[17px] text-[#5E6461] font-normal leading-[1.65] max-w-2xl">
                  <Tr>Comprehensive real estate visual presentation solutions. Combining European client support with our high-end 3D and media post-production studio in Vietnam.</Tr>
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('portfolio')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-[#E9653B] hover:bg-[#D4542B] text-white text-[14px] font-semibold transition-colors cursor-pointer shadow-xs"
                  >
                    <span><Tr>View portfolio</Tr></span>
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRequestQuote}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[8px] bg-[#FAF8F4] hover:bg-[#F2EDE5] text-[#253331] text-[14px] font-semibold border border-[#E4DED5] transition-colors cursor-pointer"
                  >
                    <span><Tr>Request project quote</Tr></span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentRoute('/pricing/price')}
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-[8px] text-[14px] font-semibold text-[#3E6665] hover:text-[#253331] hover:bg-[#F2EDE5] transition-colors cursor-pointer"
                  >
                    <span><Tr>Pricing table</Tr></span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-16/10 rounded-[8px] overflow-hidden bg-[#F2EDE5] border border-[#E4DED5] shadow-xs">
                <img loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85"
                  alt={tr("LS Media Company Profile Architectural Render")}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto px-3.5 py-2 rounded-[6px] bg-black/65 backdrop-blur-xs text-white text-[12px] flex items-center justify-between sm:justify-start gap-3">
                  <span className="font-medium"><Tr>Courtyard House &bull; Flagship 3D Visualisation</Tr></span>
                  <span className="text-[#FAF8F4]/80"><Tr>Exterior &amp; Interior</Tr></span>
                </div>
              </div>
            </section>

            {/* SECTION 02 — ABOUT LS MEDIA */}
            <section id="about" className="scroll-mt-24 sm:scroll-mt-28 space-y-6 pt-4 border-t border-[#E4DED5]">
              <div>
                <span className="text-[12px] font-semibold text-[#E9653B] uppercase tracking-wider block">
                  <Tr>02. About LS Media</Tr>
                </span>
                <h2 className="font-['Josefin_Sans',sans-serif] text-[26px] sm:text-[32px] font-semibold text-[#253331] tracking-[-0.02em] mt-1">
                  <Tr>The team behind your property presentations.</Tr>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5 aspect-4/3 rounded-[8px] overflow-hidden bg-[#F2EDE5] border border-[#E4DED5]">
                  <img decoding="async"
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
                    alt={tr("LS Media studio visual")}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="md:col-span-7 space-y-4 text-[15px] sm:text-[16px] text-[#5E6461] leading-[1.65]">
                  <p className="text-[#253331] font-medium text-[16px] sm:text-[17px]">
                    <Tr>LS Media unites international client coordination in Spain with a dedicated production studio in Vietnam. We craft premium marketing visuals for developers, estate agents, architects, and media agencies worldwide.</Tr>
                  </p>
                  <p>
                    <Tr>From initial CAD drawings and photo brackets to final high-resolution delivery, you get dependable European project management paired with scalable production power.</Tr>
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="p-4 rounded-[8px] bg-[#FAF8F4] border border-[#E4DED5] space-y-1">
                      <div className="text-[12px] font-semibold text-[#E9653B] uppercase tracking-wider">
                        <Tr>Spain &bull; Client Management</Tr>
                      </div>
                      <div className="text-[13px] text-[#253331] font-medium leading-[1.5]">
                        <Tr>Direct contact for quotes, briefs, styling advice and timelines.</Tr>
                      </div>
                      <div className="text-[12px] text-[#5E6461] pt-0.5">
                        <Tr>CET timezone &bull; EU invoicing compliant</Tr>
                      </div>
                    </div>
                    <div className="p-4 rounded-[8px] bg-[#FAF8F4] border border-[#E4DED5] space-y-1">
                      <div className="text-[12px] font-semibold text-[#E9653B] uppercase tracking-wider">
                        <Tr>Vietnam &bull; Production Studio</Tr>
                      </div>
                      <div className="text-[13px] text-[#253331] font-medium leading-[1.5]">
                        <Tr>Skilled team of 3D artists, retouchers and video creators.</Tr>
                      </div>
                      <div className="text-[12px] text-[#5E6461] pt-0.5">
                        <Tr>High capacity &bull; 24h photo turnaround</Tr>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 03 — SERVICES & CAPABILITIES */}
            <section id="services" className="scroll-mt-24 sm:scroll-mt-28 space-y-6 pt-4 border-t border-[#E4DED5]">
              <div>
                <span className="text-[12px] font-semibold text-[#E9653B] uppercase tracking-wider block">
                  <Tr>03. Services &amp; Capabilities</Tr>
                </span>
                <h2 className="font-['Josefin_Sans',sans-serif] text-[26px] sm:text-[32px] font-semibold text-[#253331] tracking-[-0.02em] mt-1">
                  <Tr>Visuals for every stage of real estate marketing.</Tr>
                </h2>
                <p className="text-[15px] text-[#5E6461] mt-1">
                  <Tr>From off-plan architectural developments to existing residential and commercial listings.</Tr>
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {BROCHURE_SERVICES.map((srv) => (
                  <div
                    key={srv.id}
                    className="rounded-[8px] border border-[#E4DED5] overflow-hidden bg-white hover:border-[#3E6665] transition-all flex flex-col justify-between group shadow-xs"
                  >
                    <div>
                      <div className="relative aspect-16/10 bg-[#F2EDE5] overflow-hidden">
                        <img decoding="async"
                          src={srv.image}
                          alt={tr(srv.title as string)}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                        />
                        <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-[4px] bg-black/60 backdrop-blur-xs text-white text-[11px] font-medium">
                          <Tr>{srv.tag}</Tr>
                        </div>
                      </div>

                      <div className="p-5 space-y-2">
                        <h3 className="font-['Josefin_Sans',sans-serif] text-[19px] font-semibold text-[#253331]">
                          <Tr>{srv.title}</Tr>
                        </h3>
                        <p className="text-[14px] text-[#5E6461] leading-[1.6]">
                          <Tr>{srv.description}</Tr>
                        </p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <button
                        type="button"
                        onClick={() => navigateToServiceSection(srv.sectionId || 'photo-video-editing')}
                        className="text-[13px] font-semibold text-[#E9653B] hover:text-[#D4542B] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <span><Tr>Explore service</Tr></span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 04 — COMPANY PORTFOLIO */}
            <section id="portfolio" className="scroll-mt-24 sm:scroll-mt-28 space-y-6 pt-4 border-t border-[#E4DED5]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[12px] font-semibold text-[#E9653B] uppercase tracking-wider block">
                    <Tr>04. Company Portfolio</Tr>
                  </span>
                  <h2 className="font-['Josefin_Sans',sans-serif] text-[26px] sm:text-[32px] font-semibold text-[#253331] tracking-[-0.02em] mt-1">
                    <Tr>Featured property projects &amp; case studies.</Tr>
                  </h2>
                  <p className="text-[15px] text-[#5E6461] mt-1">
                    <Tr>Browse our work across 3D renders, photo retouching, virtual staging, and floor plans.</Tr>
                  </p>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                {portfolioCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setPortfolioCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                      portfolioCategory === cat.id
                        ? 'bg-[#3E6665] text-white border-[#3E6665]'
                        : 'bg-[#FAF8F4] text-[#5E6461] border-[#E4DED5] hover:bg-[#F2EDE5] hover:text-[#253331]'
                    }`}
                  >
                    <Tr>{cat.label}</Tr>
                  </button>
                ))}
              </div>

              {/* Portfolio Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-[8px] border border-[#E4DED5] overflow-hidden bg-white hover:border-[#3E6665] transition-all flex flex-col justify-between shadow-xs group"
                  >
                    <div>
                      <div
                        onClick={() => openFullPortfolioModal(proj)}
                        className="relative aspect-16/10 bg-[#F2EDE5] overflow-hidden cursor-pointer"
                      >
                        <img decoding="async"
                          src={proj.mainImage}
                          alt={tr(proj.title as string)}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-[4px] bg-black/65 backdrop-blur-xs text-white text-[11.5px] font-medium">
                          <Tr>{proj.categoryLabel}</Tr>
                        </div>
                        {proj.hasBeforeAfter && (
                          <div className="absolute top-3 right-3 px-2 py-0.5 rounded-[4px] bg-[#E9653B] text-white text-[11px] font-semibold">
                            <Tr>Before / After</Tr>
                          </div>
                        )}
                        <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-[6px] bg-[#253331]/90 backdrop-blur-xs text-white text-[12px] font-medium flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                          <Layers className="w-3.5 h-3.5 text-[#E9653B]" />
                          <span>{proj.galleryImages.length} <Tr>views &bull; Open brochure view</Tr></span>
                        </div>
                      </div>

                      <div className="p-5 sm:p-6 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] text-[#E9653B] font-semibold uppercase tracking-wide">
                            <Tr>{proj.propertyType}</Tr>
                          </span>
                          <span className="text-[12px] text-[#5E6461] font-medium">
                            <Tr>{proj.turnaround}</Tr>
                          </span>
                        </div>

                        <h3 className="font-['Josefin_Sans',sans-serif] text-[20px] sm:text-[22px] font-semibold text-[#253331]">
                          <Tr>{proj.title}</Tr>
                        </h3>

                        <p className="text-[14px] text-[#5E6461] leading-[1.6]">
                          <Tr>{proj.summary}</Tr>
                        </p>

                        <div className="pt-3 border-t border-[#E4DED5] text-[12.5px] space-y-1 text-[#5E6461]">
                          {proj.specs.map((spec, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#E9653B]" />
                              <span><Tr>{spec}</Tr></span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 pt-0">
                      <button
                        type="button"
                        onClick={() => openFullPortfolioModal(proj)}
                        className="w-full py-2.5 rounded-[6px] bg-[#FAF8F4] hover:bg-[#F2EDE5] text-[#253331] text-[13.5px] font-semibold border border-[#E4DED5] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Layers className="w-4 h-4 text-[#E9653B]" />
                        <span><Tr>Inspect project specs</Tr></span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 05 — QUALITY & CRAFTSMANSHIP */}
            <section id="quality" className="scroll-mt-24 sm:scroll-mt-28 space-y-8 pt-4 border-t border-[#E4DED5]">
              <div>
                <span className="text-[12px] font-semibold text-[#E9653B] uppercase tracking-wider block">
                  <Tr>05. Quality &amp; Craftsmanship</Tr>
                </span>
                <h2 className="font-['Josefin_Sans',sans-serif] text-[26px] sm:text-[32px] font-semibold text-[#253331] tracking-[-0.02em] mt-1">
                  <Tr>The details that distinguish real estate presentations.</Tr>
                </h2>
                <p className="text-[15px] text-[#5E6461] mt-1">
                  <Tr>Explore lighting accuracy, material fidelity, and natural retouching precision.</Tr>
                </p>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[18px] font-semibold text-[#253331]">
                    <Tr>{BROCHURE_QUALITY.beforeAfter.title}</Tr>
                  </h3>
                  <p className="text-[14px] text-[#5E6461]">
                    <Tr>{BROCHURE_QUALITY.beforeAfter.description}</Tr>
                  </p>
                </div>
                <div className="flex items-center justify-between text-[12.5px] text-[#5E6461]">
                  <span className="font-medium text-[#253331]">
                    <Tr>{BROCHURE_QUALITY.beforeAfter.beforeLabel}</Tr> / <Tr>{BROCHURE_QUALITY.beforeAfter.afterLabel}</Tr>
                  </span>
                  <span><Tr>{BROCHURE_QUALITY.beforeAfter.instruction}</Tr></span>
                </div>
                <BeforeAfterComparison
                  beforeImage={BROCHURE_QUALITY.beforeAfter.beforeImage}
                  afterImage={BROCHURE_QUALITY.beforeAfter.afterImage}
                  beforeLabel={BROCHURE_QUALITY.beforeAfter.beforeLabel}
                  afterLabel={BROCHURE_QUALITY.beforeAfter.afterLabel}
                  caption={BROCHURE_QUALITY.beforeAfter.instruction}
                />
              </div>

              <div className="space-y-3 pt-4 border-t border-[#E4DED5]">
                <div className="space-y-1">
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[18px] font-semibold text-[#253331]">
                    <Tr>{BROCHURE_QUALITY.planToRender.title}</Tr>
                  </h3>
                  <p className="text-[14px] text-[#5E6461]">
                    <Tr>{BROCHURE_QUALITY.planToRender.description}</Tr>
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="relative aspect-4/3 rounded-[8px] overflow-hidden bg-[#F2EDE5] border border-[#E4DED5]">
                      <img decoding="async"
                        src={BROCHURE_QUALITY.planToRender.planImage}
                        alt={tr(BROCHURE_QUALITY.planToRender.planLabel as string)}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-[4px] bg-black/60 text-white text-[11px] font-medium">
                        <Tr>{BROCHURE_QUALITY.planToRender.planLabel}</Tr>
                      </div>
                    </div>
                    <p className="text-[13px] text-[#5E6461]"><Tr>Input drawings: 2D CAD floor plan with room dimensions</Tr></p>
                  </div>
                  <div className="space-y-2">
                    <div className="relative aspect-4/3 rounded-[8px] overflow-hidden bg-[#F2EDE5] border border-[#E4DED5]">
                      <img decoding="async"
                        src={BROCHURE_QUALITY.planToRender.renderImage}
                        alt={tr(BROCHURE_QUALITY.planToRender.renderLabel as string)}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-[4px] bg-[#E9653B] text-white text-[11px] font-medium">
                        <Tr>{BROCHURE_QUALITY.planToRender.renderLabel}</Tr>
                      </div>
                    </div>
                    <p className="text-[13px] text-[#5E6461]"><Tr>Final output: Fully textured 3D exterior visualization</Tr></p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#E4DED5]">
                <div className="space-y-1">
                  <h3 className="font-['Josefin_Sans',sans-serif] text-[18px] font-semibold text-[#253331]">
                    <Tr>{BROCHURE_QUALITY.consistentViews.title}</Tr>
                  </h3>
                  <p className="text-[14px] text-[#5E6461]">
                    <Tr>{BROCHURE_QUALITY.consistentViews.description}</Tr>
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {BROCHURE_QUALITY.consistentViews.images.map((view, vIdx) => (
                    <div
                      key={vIdx}
                      className="rounded-[8px] border border-[#E4DED5] overflow-hidden bg-white shadow-2xs"
                    >
                      <div className="aspect-4/3 bg-[#F2EDE5] overflow-hidden">
                        <img decoding="async"
                          src={view.url}
                          alt={tr(view.title as string)}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-3 text-center">
                        <span className="text-[13px] font-semibold text-[#253331]">
                          <Tr>{view.title}</Tr>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 06 — PRODUCTION PROCESS */}
            <section id="how-we-work" className="scroll-mt-24 sm:scroll-mt-28 space-y-6 pt-4 border-t border-[#E4DED5]">
              <div>
                <span className="text-[12px] font-semibold text-[#E9653B] uppercase tracking-wider block">
                  <Tr>06. Production Process</Tr>
                </span>
                <h2 className="font-['Josefin_Sans',sans-serif] text-[26px] sm:text-[32px] font-semibold text-[#253331] tracking-[-0.02em] mt-1">
                  <Tr>How we coordinate and deliver your visual assets.</Tr>
                </h2>
                <p className="text-[15px] text-[#5E6461] mt-1">
                  <Tr>A structured four-step workflow ensuring predictable turnaround and clear communication.</Tr>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {BROCHURE_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="p-5 rounded-[8px] border border-[#E4DED5] bg-[#FAF8F4] space-y-2.5 hover:border-[#3E6665] transition-colors"
                  >
                    <div className="w-8 h-8 rounded-[6px] bg-white border border-[#E4DED5] font-mono text-[13px] font-bold text-[#E9653B] flex items-center justify-center shadow-2xs">
                      <Tr>{step.num}</Tr>
                    </div>
                    <h3 className="font-['Josefin_Sans',sans-serif] text-[16px] font-semibold text-[#253331] leading-[1.3]">
                      <Tr>{step.title}</Tr>
                    </h3>
                    <p className="text-[13px] text-[#5E6461] leading-[1.55]">
                      <Tr>{step.desc}</Tr>
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 07 — LET'S WORK TOGETHER */}
            <section id="contact" className="scroll-mt-24 sm:scroll-mt-28 pt-4 border-t border-[#E4DED5]">
              <div className="p-7 sm:p-10 rounded-[10px] bg-[#3E6665] text-white space-y-6">
                <div className="space-y-2">
                  <span className="text-[12px] font-semibold text-[#E9653B] uppercase tracking-wider block">
                    <Tr>07. Let&apos;s work together</Tr>
                  </span>
                  <h2 className="font-['Josefin_Sans',sans-serif] text-[26px] sm:text-[32px] font-semibold text-white tracking-[-0.02em]">
                    <Tr>Tell us about your next project.</Tr>
                  </h2>
                  <p className="text-[15px] sm:text-[16px] text-[#FAF8F4]/80 max-w-xl font-normal leading-[1.6]">
                    <Tr>Send your CAD plans, reference photos or project brief to get started. We review deliverables within hours and confirm schedules directly.</Tr>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleRequestQuote}
                    className="px-6 py-3 rounded-[8px] bg-[#E9653B] hover:bg-[#D4542B] text-white text-[14px] font-semibold transition-colors cursor-pointer shadow-xs"
                  >
                    <Tr>Request a quote</Tr>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentRoute('/pricing/price')}
                    className="px-6 py-3 rounded-[8px] bg-white/10 hover:bg-white text-white hover:text-[#253331] text-[14px] font-semibold border border-white/20 hover:border-white transition-colors cursor-pointer"
                  >
                    <Tr>View price list</Tr>
                  </button>
                  {BROCHURE_CONFIG.pdfUrl ? (
                    <a
                      href={BROCHURE_CONFIG.pdfUrl}
                      download
                      className="px-5 py-3 rounded-[8px] bg-white/10 hover:bg-white text-white hover:text-[#253331] text-[14px] font-semibold border border-white/20 transition-colors inline-flex items-center gap-2"
                    >
                      <FileDown className="w-4 h-4 text-[#E9653B]" />
                      <span><Tr>Download company profile (PDF)</Tr></span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRequestPdfModalOpen(true)}
                      className="px-5 py-3 rounded-[8px] bg-transparent hover:bg-white/10 text-[#FAF8F4]/80 hover:text-white text-[14px] font-medium border border-white/15 transition-colors cursor-pointer inline-flex items-center gap-2"
                    >
                      <FileDown className="w-4 h-4 text-[#E9653B]" />
                      <span><Tr>Request PDF profile</Tr></span>
                    </button>
                  )}
                </div>

                <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px] text-[#FAF8F4]/90">
                  <div>
                    <span className="block text-[#FAF8F4]/60 text-[11.5px] uppercase tracking-wider"><Tr>Email Inquiry</Tr></span>
                    <strong className="text-white font-medium"><Tr>hello@lsmedia.pro</Tr></strong>
                  </div>
                  <div>
                    <span className="block text-[#FAF8F4]/60 text-[11.5px] uppercase tracking-wider"><Tr>Client Management</Tr></span>
                    <strong className="text-white font-medium"><Tr>Spain &bull; Europe (CET)</Tr></strong>
                  </div>
                  <div>
                    <span className="block text-[#FAF8F4]/60 text-[11.5px] uppercase tracking-wider"><Tr>Specialized Studio</Tr></span>
                    <strong className="text-white font-medium"><Tr>Vietnam Production Hub</Tr></strong>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>

      <BrochureLightbox
        project={selectedBrochureProject}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />

      <ProjectBrochureModal
        project={activePortfolioDetailProject}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onGetQuote={(p) => {
          setIsDetailModalOpen(false);
          handleRequestQuote();
        }}
      />

      {requestPdfModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-[#FAF8F4] rounded-[10px] border border-[#E4DED5] max-w-md w-full p-6 space-y-4 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4DED5]">
              <div className="flex items-center gap-2">
                <FileDown className="w-4 h-4 text-[#E9653B]" />
                <h3 className="font-['Josefin_Sans',sans-serif] text-[18px] font-semibold text-[#253331]">
                  <Tr>Request LS Media Company Profile (PDF)</Tr>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRequestPdfModalOpen(false)}
                className="p-1 rounded-full text-[#5E6461] hover:text-[#253331] cursor-pointer"
                aria-label={tr("Close")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {pdfRequestedSubmitted ? (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-[#3E6665] mx-auto" />
                <h4 className="font-semibold text-[16px] text-[#253331]"><Tr>Request Received</Tr></h4>
                <p className="text-[13px] text-[#5E6461]">
                  <Tr>Our client management team will email the full capability PDF company profile to you shortly.</Tr>
                </p>
              </div>
            ) : (
              <form onSubmit={handlePdfSubmit} className="space-y-3.5 text-[13.5px]">
                <p className="text-[#5E6461]">
                  <Tr>Enter your email address to receive our complete print-resolution company profile &amp; portfolio directly:</Tr>
                </p>
                <div>
                  <label className="block text-[12.5px] font-medium text-[#253331] mb-1">
                    <Tr>Your professional email</Tr>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder={tr("name@company.com")}
                    value={pdfEmail}
                    onChange={(e) => setPdfEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-[6px] bg-white border border-[#E4DED5] text-[#253331] focus:outline-none focus:ring-2 focus:ring-[#3E6665] text-[14px]"
                  />
                </div>
                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setRequestPdfModalOpen(false)}
                    className="px-4 py-2 rounded-[6px] text-[#5E6461] hover:bg-[#F2EDE5] text-[13px] font-medium cursor-pointer"
                  >
                    <Tr>Cancel</Tr>
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-[6px] bg-[#E9653B] hover:bg-[#D4542B] text-white text-[13px] font-semibold cursor-pointer transition-colors shadow-xs"
                  >
                    <Tr>Send PDF to email</Tr>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
