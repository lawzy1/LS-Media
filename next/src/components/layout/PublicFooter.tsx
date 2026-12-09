'use client';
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
              Professional real estate photo editing, 3D architectural rendering, and floor plans for property professionals worldwide.
            </p>
            <div className="space-y-2 text-xs text-[#5E6461] pt-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B]" />
                <span>24h photo turnaround</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E9653B]" />
                <span>2–3 working days turnaround for 3D renderings</span>
              </div>
            </div>
          </div>

          {/* Column 2: Replaced Services List & FAQ */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[18px] font-semibold text-[#253331] tracking-tight">
              Services &amp; FAQ
            </h4>
            <ul className="space-y-2.5 text-sm text-[#5E6461] font-normal">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToServicesGroup('photo-video-editing')}
                  className="hover:text-[#253331] hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                >
                  Photo &amp; Video editing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToServicesGroup('3d-rendering')}
                  className="hover:text-[#253331] hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                >
                  3D rendering
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToServicesGroup('architectural-animation')}
                  className="hover:text-[#253331] hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                >
                  Architectural animation video
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={navigateToFaq}
                  className="hover:text-[#253331] hover:underline underline-offset-4 transition-colors cursor-pointer text-left flex items-center gap-1.5 font-medium text-[#3E6665]"
                >
                  <span>FAQ</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FAF8F4] border border-[#E4DED5] text-[#253331]">
                    Help
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[18px] font-semibold text-[#253331] tracking-tight">Company</h4>
            <ul className="space-y-2.5 text-sm text-[#5E6461] font-normal">
              <li>
                <button onClick={() => navigateTo('/du-an')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('/bang-gia')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  Pricing
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('/brochure')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  Brochure
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('/ve-chung-toi')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  About
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('/lien-he')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  Contact
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('/khach-hang')} className="hover:text-[#253331] transition-colors cursor-pointer">
                  Client portal
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Operations (Light beige card) */}
          <div className="lg:col-span-3 space-y-3 bg-[#FAF8F4] p-4 sm:p-5 rounded-lg border border-[#E4DED5]">
            <h4 className="text-[18px] font-semibold text-[#253331] tracking-tight">Get in touch</h4>
            <div className="space-y-2.5 text-xs text-[#5E6461] font-normal">
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-[#253331] block">Email:</span>
                  <a
                    href="mailto:thomas@ls-media.es"
                    className="text-[#5E6461] hover:text-[#253331] hover:underline transition-colors"
                  >
                    thomas@ls-media.es
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MessageSquare className="w-4 h-4 text-[#E9653B] shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-[#253331] block">WhatsApp:</span>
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
                  <span className="font-medium text-[#253331] block">Support hours:</span>
                  <span>Mon &ndash; Sat &bull; CET / GMT+1 coverage</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5E6461]">
          <p>&copy; {new Date().getFullYear()} LS Media. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
