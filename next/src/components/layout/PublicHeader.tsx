'use client';
import { Link } from '../../i18n/navigation';
import { toNextPath } from '../../data/mockStore';
import { Tr } from '../ui/Tr';
import React, { useState, useEffect, useRef } from 'react';
import { useMockStore } from '../../data/mockStore';
import { AppRoute } from '../../types';
import { BrandLogo } from '../ui/BrandLogo';
import {
  LogIn,
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
  UserCheck,
  Wrench,
  Settings,
  Globe,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { useLanguage, Language, LANGUAGES } from '../../context/LanguageContext';
import { useOrderCart } from '../../context/OrderCartContext';

export const PublicHeader: React.FC = () => {
  const { currentRoute, setCurrentRoute, openQuoteModal } = useMockStore();
  const { language, setLanguage, t, tr } = useLanguage();
  const { totalItemCount } = useOrderCart();

  const [loginDropdownOpen, setLoginDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [pricingDropdownOpen, setPricingDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const loginRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);

  const navigateTo = (route: AppRoute | string) => {
    setCurrentRoute(route as AppRoute);
    setLoginDropdownOpen(false);
    setLangDropdownOpen(false);
    setPricingDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Links navigate on their own; this only closes whatever menu was open.
  const closeMenus = () => {
    setLoginDropdownOpen(false);
    setLangDropdownOpen(false);
    setPricingDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const isPriceActive =
    currentRoute === '/bang-gia' ||
    currentRoute === '/pricing' ||
    currentRoute === '/pricing/price' ||
    currentRoute === '/order' ||
    currentRoute === '/build-order';
  const isOrderActive = currentRoute === '/order' || currentRoute === '/build-order';
  const isBrochureActive = currentRoute === '/brochure' || currentRoute === '/pricing/brochure';

  // Close dropdowns on click outside or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (loginRef.current && !loginRef.current.contains(event.target as Node)) {
        setLoginDropdownOpen(false);
      }
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
      if (pricingRef.current && !pricingRef.current.contains(event.target as Node)) {
        setPricingDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangDropdownOpen(false);
        setLoginDropdownOpen(false);
        setPricingDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleGetQuote = () => {
    openQuoteModal();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-3 sm:top-4 z-40 px-3 sm:px-6 max-w-7xl mx-auto w-full transition-all font-sans">
      {/* Floating Glass Pill Container */}
      <div className="w-full rounded-full bg-white/90 backdrop-blur-md border border-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.06)] px-4 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between transition-all">
        {/* 1. Official Logo */}
        <Link
          href={toNextPath('/')} onClick={closeMenus}
          className="flex items-center gap-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9653B] rounded-full"
          aria-label={tr("LS Media Home")}
        >
          <BrandLogo size="md" showText={true} />
        </Link>

        {/* 2. Main Menu Desktop: Services | Our work | Who we help | Pricing | About */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {/* Services */}
          <Link
            href={toNextPath('/dich-vu')} onClick={closeMenus}
            className={`px-3.5 py-1.5 text-[14.5px] font-medium transition-colors rounded-full cursor-pointer ${
              currentRoute === '/dich-vu' || currentRoute === '/services'
                ? 'text-[#253331] font-semibold bg-[#F2EDE5]'
                : 'text-[#253331] hover:text-[#253331] hover:bg-[#F2EDE5]/70'
            }`}
          >
            {t('nav.services')}
          </Link>

          {/* Portfolio */}
          <Link
            href={toNextPath('/du-an')} onClick={closeMenus}
            className={`px-3.5 py-1.5 text-[14.5px] font-medium transition-colors rounded-full cursor-pointer ${
              currentRoute === '/du-an' || currentRoute === '/portfolio' || currentRoute === '/our-work'
                ? 'text-[#253331] font-semibold bg-[#F2EDE5]'
                : 'text-[#253331] hover:text-[#253331] hover:bg-[#F2EDE5]/70'
            }`}
          >
            {t('nav.portfolio')}
          </Link>

          {/* Pricing Dropdown */}
          <div className="relative" ref={pricingRef}>
            <button
              onClick={() => setPricingDropdownOpen(!pricingDropdownOpen)}
              className={`px-3.5 py-1.5 text-[14.5px] font-medium transition-colors rounded-full cursor-pointer flex items-center gap-1.5 ${
                isPriceActive
                  ? 'text-[#253331] font-semibold bg-[#F2EDE5]'
                  : 'text-[#253331] hover:text-[#253331] hover:bg-[#F2EDE5]/70'
              }`}
              aria-expanded={pricingDropdownOpen}
            >
              <span>{t('nav.pricing')}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#5E6461] transition-transform duration-150 ${
                  pricingDropdownOpen ? 'rotate-180 text-[#D96D47]' : ''
                }`}
              />
            </button>

            {pricingDropdownOpen && (
              <div className="absolute left-0 top-full mt-2 w-56 bg-white/95 backdrop-blur-md rounded-[14px] border border-[#E4DED5] shadow-xl p-1.5 z-50 space-y-1 animate-in fade-in slide-in-from-top-1 duration-150 font-sans">
                <Link
                  href={toNextPath('/bang-gia')} onClick={closeMenus}
                  className={`w-full text-left px-3 py-2 rounded-[10px] text-[13px] transition-colors flex flex-col cursor-pointer ${
                    currentRoute === '/bang-gia' || currentRoute === '/pricing'
                      ? 'bg-[#F2EDE5] text-[#253331] font-bold'
                      : 'text-[#253331] hover:bg-[#FAF8F4]'
                  }`}
                >
                  <span className="font-semibold text-xs"><Tr>Pricing</Tr></span>
                  <span className="text-[11px] text-[#5E6461]"><Tr>Master rates &amp; overview</Tr></span>
                </Link>

                <Link
                  href={toNextPath('/order')} onClick={closeMenus}
                  className={`w-full text-left px-3 py-2 rounded-[10px] text-[13px] transition-colors flex flex-col cursor-pointer ${
                    isOrderActive
                      ? 'bg-[#F2EDE5] text-[#253331] font-bold'
                      : 'text-[#253331] hover:bg-[#FAF8F4]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs text-[#D96D47]"><Tr>Build Your Order</Tr></span>
                    <span className="text-[9.5px] font-bold uppercase tracking-wider bg-[#D96D47]/10 text-[#D96D47] px-1.5 py-0.5 rounded"><Tr>New</Tr></span>
                  </div>
                  <span className="text-[11px] text-[#5E6461]"><Tr>Interactive configurator</Tr></span>
                </Link>
              </div>
            )}
          </div>

          {/* Brochure */}
          <Link
            href={toNextPath('/brochure')} onClick={closeMenus}
            className={`px-3.5 py-1.5 text-[14.5px] font-medium transition-colors rounded-full cursor-pointer ${
              isBrochureActive
                ? 'text-[#253331] font-semibold bg-[#F2EDE5]'
                : 'text-[#253331] hover:text-[#253331] hover:bg-[#F2EDE5]/70'
            }`}
          >
            {t('nav.brochure')}
          </Link>

          {/* About */}
          <Link
            href={toNextPath('/ve-chung-toi')} onClick={closeMenus}
            className={`px-3.5 py-1.5 text-[14.5px] font-medium transition-colors rounded-full cursor-pointer ${
              currentRoute === '/ve-chung-toi'
                ? 'text-[#253331] font-semibold bg-[#F2EDE5]'
                : 'text-[#253331] hover:text-[#253331] hover:bg-[#F2EDE5]/70'
            }`}
          >
            {t('nav.about')}
          </Link>

          {/* Contact */}
          <Link
            href={toNextPath('/lien-he')} onClick={closeMenus}
            className={`px-3.5 py-1.5 text-[14.5px] font-medium transition-colors rounded-full cursor-pointer ${
              currentRoute === '/lien-he'
                ? 'text-[#253331] font-semibold bg-[#F2EDE5]'
                : 'text-[#253331] hover:text-[#253331] hover:bg-[#F2EDE5]/70'
            }`}
          >
            {t('nav.contact')}
          </Link>
        </nav>

        {/* 3. Right: Language Selector (EN / NL / ES) | Log in | Get a quote */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* 3. Compact Language Selector Dropdown: Closed: 🌐 EN ▾ */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-[12px] sm:text-[13px] font-semibold text-[#253331] bg-[#F2EDE5]/90 hover:bg-[#F2EDE5] border border-[#D96D47]/40 hover:border-[#D96D47] ring-1 ring-[#D96D47]/15 transition-all cursor-pointer shadow-2xs"
              aria-expanded={langDropdownOpen}
              aria-haspopup="listbox"
              aria-label={tr("Select language")}
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D96D47] shrink-0 stroke-[2.25]" aria-hidden="true" />
              <span className="font-bold tracking-wider">{language}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#5E6461] transition-transform duration-150 ${
                  langDropdownOpen ? 'rotate-180 text-[#D96D47]' : ''
                }`}
              />
            </button>

            {langDropdownOpen && (
              <div
                role="listbox"
                aria-label={tr("Language options")}
                className="absolute right-0 top-full mt-2 w-44 bg-white/95 backdrop-blur-md rounded-[12px] border border-[#E4DED5] shadow-xl p-1.5 z-50 space-y-0.5 animate-in fade-in slide-in-from-top-1 duration-150 font-sans"
              >
                {(
                  [
                    { code: 'EN', label: 'English (EN)' },
                    { code: 'NL', label: 'Nederlands (NL)' },
                    { code: 'ES', label: 'Español (ES)' },
                  ] as { code: Language; label: string }[]
                ).map((opt) => {
                  const isActive = language === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        setLanguage(opt.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-[8px] text-[13px] transition-colors flex items-center justify-between cursor-pointer ${
                        isActive
                          ? 'bg-[#F2EDE5] text-[#253331] font-bold'
                          : 'text-[#5E6461] hover:text-[#253331] hover:bg-[#FAF8F4]'
                      }`}
                    >
                      <span><Tr>{opt.label}</Tr></span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E9653B]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Log in menu removed: the client, staff, partner and admin portals are not part of this site yet. */}

          {/* Subtle Shopping Bag Icon with Item Counter */}
          <Link
            
            href={toNextPath('/order')} onClick={closeMenus}
            className={`relative p-2 rounded-full transition-all cursor-pointer flex items-center justify-center ${
              isOrderActive
                ? 'bg-[#F2EDE5] text-[#D96D47]'
                : 'text-[#253331] hover:bg-[#F2EDE5] hover:text-[#D96D47]'
            }`}
            title={tr("My Project Order Cart")}
            aria-label={tr("View My Project Order Cart")}
          >
            <ShoppingBag className="w-4 h-4" />
            {totalItemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D96D47] text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                {totalItemCount}
              </span>
            )}
          </Link>

          {/* Primary Action Button: "Get a quote" */}
          <button
            onClick={handleGetQuote}
            className="inline-flex items-center justify-center px-4 sm:px-5 py-2 bg-[#E9653B] hover:bg-[#D4542B] text-white text-[14px] font-semibold rounded-full transition-all cursor-pointer shadow-xs"
          >
            {t('nav.getQuote')}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full text-[#253331] hover:bg-[#F2EDE5] cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center md:hidden"
            aria-label={tr(mobileMenuOpen ? 'Close menu' : 'Open menu')}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 rounded-[20px] bg-white/95 backdrop-blur-md border border-white/80 shadow-[0_12px_40px_rgba(0,0,0,0.12)] p-4 space-y-1 animate-in fade-in slide-in-from-top-2 duration-150">
          {/* Mobile Language Selector */}
          <div className="p-2.5 bg-[#FAF8F4] rounded-[14px] border border-[#D96D47]/30 mb-2">
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#5E6461] flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#D96D47] shrink-0 stroke-[2.25]" aria-hidden="true" />
                <Tr>Language</Tr>
              </span>
              <span className="text-[11.5px] text-[#D96D47] font-semibold">{LANGUAGES[language].nativeName} ({language})</span>
            </div>
            <div className="space-y-1">
              {(
                [
                  { code: 'EN', label: 'English (EN)' },
                  { code: 'NL', label: 'Nederlands (NL)' },
                  { code: 'ES', label: 'Español (ES)' },
                ] as { code: Language; label: string }[]
              ).map((opt) => {
                const isActive = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    onClick={() => {
                      setLanguage(opt.code);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-[8px] text-xs transition-colors flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-[#253331] text-white font-bold shadow-xs'
                        : 'bg-white text-[#253331] hover:bg-[#F2EDE5] border border-[#E4DED5]'
                    }`}
                  >
                    <span><Tr>{opt.label}</Tr></span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E9653B]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <Link
            href={toNextPath('/')} onClick={closeMenus}
            className="block w-full text-left px-4 py-2.5 rounded-[10px] text-[15px] font-medium text-[#253331] hover:bg-[#F2EDE5] flex items-center"
          >
            <Tr>Home</Tr>
          </Link>
          {/* Mobile Services Link */}
          <Link
            href={toNextPath('/dich-vu')} onClick={closeMenus}
            className={`block w-full text-left px-4 py-2.5 rounded-[10px] text-[15px] font-medium transition-colors flex items-center ${
              currentRoute === '/dich-vu' || currentRoute === '/services'
                ? 'bg-[#F2EDE5] text-[#253331] font-semibold'
                : 'text-[#253331] hover:bg-[#F2EDE5]'
            }`}
          >
            {t('nav.services')}
          </Link>

          <Link
            href={toNextPath('/du-an')} onClick={closeMenus}
            className={`block w-full text-left px-4 py-2.5 rounded-[10px] text-[15px] font-medium transition-colors flex items-center ${
              currentRoute === '/du-an' || currentRoute === '/portfolio' || currentRoute === '/our-work'
                ? 'bg-[#F2EDE5] text-[#253331] font-semibold'
                : 'text-[#253331] hover:bg-[#F2EDE5]'
            }`}
          >
            {t('nav.portfolio')}
          </Link>

          {/* Mobile Pricing & Build Your Order */}
          <div className="py-1 space-y-1">
            <Link
              href={toNextPath('/bang-gia')} onClick={closeMenus}
              className={`block w-full text-left px-4 py-2.5 rounded-[10px] text-[15px] font-medium transition-colors flex items-center justify-between ${
                currentRoute === '/bang-gia' || currentRoute === '/pricing'
                  ? 'bg-[#F2EDE5] text-[#253331] font-semibold'
                  : 'text-[#253331] hover:bg-[#F2EDE5]'
              }`}
            >
              <span>{t('nav.pricing')}</span>
            </Link>
            <Link
              href={toNextPath('/order')} onClick={closeMenus}
              className={`block w-full text-left px-4 py-2.5 rounded-[10px] text-[15px] font-medium transition-colors flex items-center justify-between ${
                isOrderActive
                  ? 'bg-[#F2EDE5] text-[#D96D47] font-bold'
                  : 'text-[#D96D47] hover:bg-[#F2EDE5]'
              }`}
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#D96D47]" />
                <span><Tr>Build Your Order</Tr></span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#D96D47]/10 text-[#D96D47] px-2 py-0.5 rounded-full">
                <Tr>Interactive</Tr>
              </span>
            </Link>
          </div>
          <Link
            href={toNextPath('/brochure')} onClick={closeMenus}
            className={`block w-full text-left px-4 py-2.5 rounded-[10px] text-[15px] font-medium transition-colors flex items-center justify-between ${
              isBrochureActive
                ? 'bg-[#F2EDE5] text-[#253331] font-semibold'
                : 'text-[#253331] hover:bg-[#F2EDE5]'
            }`}
          >
            <span>{t('nav.brochure')}</span>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#E9653B] bg-[#FDEEE9] px-2 py-0.5 rounded-full">
              <Tr>Agency &amp; Dev</Tr>
            </span>
          </Link>
          <Link
            href={toNextPath('/ve-chung-toi')} onClick={closeMenus}
            className="block w-full text-left px-4 py-2.5 rounded-[10px] text-[15px] font-medium text-[#253331] hover:bg-[#F2EDE5] flex items-center"
          >
            {t('nav.about')}
          </Link>
          <Link
            href={toNextPath('/lien-he')} onClick={closeMenus}
            className={`block w-full text-left px-4 py-2.5 rounded-[10px] text-[15px] font-medium transition-colors flex items-center ${
              currentRoute === '/lien-he'
                ? 'text-[#253331] font-semibold bg-[#F2EDE5]'
                : 'text-[#253331] hover:bg-[#F2EDE5]'
            }`}
          >
            {t('nav.contact')}
          </Link>

          <div className="pt-3 border-t border-[#E4DED5] space-y-2">
            <button
              onClick={handleGetQuote}
              className="w-full py-2.5 bg-[#E9653B] hover:bg-[#D4542B] text-white text-[15px] font-semibold rounded-full transition-colors cursor-pointer text-center flex items-center justify-center shadow-xs"
            >
              {t('nav.getQuote')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
