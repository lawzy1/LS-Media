'use client';
import { Link } from '../../i18n/navigation';
import { toNextPath } from '../../data/mockStore';
import { Tr } from '../ui/Tr';
import React from 'react';
import { useMockStore } from '../../data/mockStore';
import { AppRoute } from '../../types';
import { BrandLogo } from '../ui/BrandLogo';
import {
  Clock,
  Mail,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';

export const PublicFooter: React.FC = () => {
  const { currentRoute, setCurrentRoute } = useMockStore();

  const navigateTo = (route: AppRoute) => {
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToServicesGroup = (groupId: string) => {
    if (currentRoute !== '/dich-vu') {
      setCurrentRoute('/dich-vu');
      setTimeout(() => {
        const el = document.getElementById(groupId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.getElementById(groupId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToFaq = () => {
    if (currentRoute !== '/') {
      setCurrentRoute('/');
      setTimeout(() => {
        const el = document.getElementById('faq');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.getElementById('faq');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#EFE9DF] text-[#253331] border-t border-[#E4DED5] text-sm font-sans transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        {/* Row 1: Brand, Services, Quick Links, Working Hours */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E4DED5]">
          {/* Column 1: Brand & Identity */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="md" theme="light" showText={true} />
            <p className="text-[#5E6461] text-sm leading-relaxed max-w-sm">
              <Tr>Professional real estate photo editing, 3D architectural rendering, and floor plans for property professionals worldwide.</Tr>
            </p>
            <div className="space-y-2 text-xs text-[#5E6461] pt-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B]" />
                <span><Tr>24h photo turnaround</Tr></span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B]" />
                <span><Tr>2–3 working days turnaround for 3D renderings</Tr></span>
              </div>
            </div>
          </div>

          {/* Column 2: Replaced Services List & FAQ */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[18px] font-semibold text-[#253331] tracking-tight">
              <Tr>Services &amp; FAQ</Tr>
            </h4>
            <ul className="space-y-2.5 text-sm text-[#5E6461] font-normal">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToServicesGroup('photo-video-editing')}
                  className="hover:text-[#253331] hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                >
                  <Tr>Photo &amp; Video editing</Tr>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToServicesGroup('3d-rendering')}
                  className="hover:text-[#253331] hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                >
                  <Tr>3D rendering</Tr>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToServicesGroup('architectural-animation')}
                  className="hover:text-[#253331] hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                >
                  <Tr>Architectural animation video</Tr>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={navigateToFaq}
                  className="hover:text-[#253331] hover:underline underline-offset-4 transition-colors cursor-pointer text-left flex items-center gap-1.5 font-medium text-[#3E6665]"
                >
                  <span><Tr>FAQ</Tr></span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FAF8F4] border border-[#E4DED5] text-[#253331]">
                    <Tr>Help</Tr>
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[18px] font-semibold text-[#253331] tracking-tight"><Tr>Company</Tr></h4>
            <ul className="space-y-2.5 text-sm text-[#5E6461] font-normal">
              <li>
                <Link href={toNextPath('/du-an')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  <Tr>Portfolio</Tr>
                </Link>
              </li>
              <li>
                <Link href={toNextPath('/bang-gia')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  <Tr>Pricing</Tr>
                </Link>
              </li>
              <li>
                <Link href={toNextPath('/brochure')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  <Tr>Brochure</Tr>
                </Link>
              </li>
              <li>
                <Link href={toNextPath('/ve-chung-toi')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  <Tr>About</Tr>
                </Link>
              </li>
              <li>
                <Link href={toNextPath('/lien-he')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  <Tr>Contact</Tr>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Operations (Light beige card) */}
          <div className="lg:col-span-3 space-y-3 bg-[#FAF8F4] p-4 sm:p-5 rounded-lg border border-[#E4DED5]">
            <h4 className="text-[18px] font-semibold text-[#253331] tracking-tight"><Tr>Get in touch</Tr></h4>
            <div className="space-y-2.5 text-xs text-[#5E6461] font-normal">
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-[#253331] block"><Tr>Email:</Tr></span>
                  <a
                    href="mailto:thomas@ls-media.es"
                    className="text-[#5E6461] hover:text-[#253331] hover:underline transition-colors"
                  >
                    <Tr>thomas@ls-media.es</Tr>
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MessageSquare className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-[#253331] block"><Tr>WhatsApp:</Tr></span>
                  <a
                    href="https://wa.me/34610323713"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5E6461] hover:text-[#253331] hover:underline transition-colors inline-block"
                  >
                    +34 610 323 713
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2 pt-1 border-t border-[#E4DED5]">
                <Clock className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-[#253331] block"><Tr>Support hours:</Tr></span>
                  <span><Tr>Mon &ndash; Sat &bull; CET / GMT+1 coverage</Tr></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5E6461]">
          <p>&copy; {new Date().getFullYear()} <Tr>LS Media. All rights reserved.</Tr></p>
        </div>
      </div>
    </footer>
  );
};
