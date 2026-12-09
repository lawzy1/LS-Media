'use client';
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useRouter, usePathname } from '../i18n/navigation';
import { INITIAL_SERVICES } from './servicesSeed';
import type { ConfiguredPackage, ServiceItem } from '../types';

// Replaces the Vite app's 1400-line mock store for the public site: route changes go through
// the Next router, the quote modal and contact prefill live here, inquiries post to /api/inquiries.
export interface ContactPrefill {
  topic?: string;
  segment?: string;
  serviceId?: string;
  initialMessage?: string;
  recipient?: 'thomas' | 'lin' | 'general' | string;
}

// Old Vite routes (Vietnamese and English aliases) to new locale-less Next paths.
const ROUTES: Record<string, string> = {
  '/': '/',
  '/dich-vu': '/services', '/services': '/services', '/our-services': '/services',
  '/virtual-tour': '/virtual-tour', '/360-virtual-tour': '/virtual-tour',
  '/du-an': '/projects', '/portfolio': '/projects', '/our-work': '/projects',
  '/bang-gia': '/pricing', '/pricing': '/pricing', '/pricing/price': '/pricing',
  '/company-profile': '/company-profile', '/pricing/company-profile': '/company-profile',
  '/pricing/company-portfolio': '/company-profile',
  '/order': '/order', '/dat-hang': '/order', '/build-order': '/order', '/build-your-order': '/order',
  '/brochure': '/brochure', '/pricing/brochure': '/brochure',
  '/ve-chung-toi': '/about', '/lien-he': '/contact',
};

export function toNextPath(route: string): string {
  if (ROUTES[route]) return ROUTES[route];
  if (route.startsWith('/du-an/')) return `/projects/${route.slice('/du-an/'.length)}`;
  if (route.startsWith('/dich-vu/')) return '/services';
  return route;
}

export interface InquiryInput {
  customerName: string;
  company?: string;
  email: string;
  phone?: string;
  recipient: 'thomas' | 'lin';
  services: string[];
  desiredTimeline: string;
  message: string;
  fileLink?: string;
  website?: string;
}

// New paths back to the old route names some components still compare against (active nav, scroll rules).
const OLD_ROUTE: Record<string, string> = {
  '/projects': '/du-an', '/services': '/dich-vu', '/pricing': '/bang-gia',
  '/about': '/ve-chung-toi', '/contact': '/lien-he', '/order': '/order',
};

interface Store {
  currentRoute: string;
  services: ServiceItem[];
  configuredPackage: ConfiguredPackage | null;
  saveConfiguredPackage: (pkg: ConfiguredPackage) => void;
  addNewMockOrder: (order: { projectName?: string; clientCompany?: string; clientContact?: string; serviceIds?: string[] }) => void;
  setCurrentRoute: (route: string) => void;
  navigateToContactWithContext: (prefill: ContactPrefill) => void;
  navigateToServiceSection: (sectionId: string) => void;
  contactPrefill: ContactPrefill | null;
  setContactPrefill: (p: ContactPrefill | null) => void;
  isQuoteModalOpen: boolean;
  quoteModalService?: string;
  quoteModalNote?: string;
  openQuoteModal: (serviceName?: string, initialNote?: string) => void;
  closeQuoteModal: () => void;
  addNewInquiry: (data: InquiryInput) => Promise<{ success: boolean; emailConfigured: boolean; error?: string; notificationSent?: boolean; inquiry?: { inquiryCode: string } }>;
}

const Ctx = createContext<Store | null>(null);

export const MockStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const currentRoute = pathname.startsWith('/projects/') ? `/du-an/${pathname.slice(10)}` : OLD_ROUTE[pathname] || pathname;
  const [configuredPackage, setConfiguredPackage] = useState<ConfiguredPackage | null>(null);
  useEffect(() => {
    try {
      const saved = localStorage.getItem('lsm_configured_package');
      if (saved) setConfiguredPackage(JSON.parse(saved));
    } catch {
      // ignore a corrupt draft
    }
  }, []);
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);
  const [quote, setQuote] = useState<{ open: boolean; service?: string; note?: string }>({ open: false });

  const setCurrentRoute = useCallback(
    (route: string) => {
      router.push(toNextPath(route));
    },
    [router],
  );

  const postInquiry = async (data: InquiryInput) => {
    const res = await fetch('/api/inquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    return res.json();
  };

  const value: Store = {
    currentRoute,
    services: INITIAL_SERVICES,
    configuredPackage,
    saveConfiguredPackage: (pkg) => {
      setConfiguredPackage(pkg);
      localStorage.setItem('lsm_configured_package', JSON.stringify(pkg));
    },
    // Quote dialogs used to add a mock order; now they send the studio a real inquiry.
    addNewMockOrder: (o) => {
      void postInquiry({
        customerName: o.clientContact || 'Prospective client',
        company: o.clientCompany,
        email: (o.clientContact?.match(/[^\s()]+@[^\s()·]+/) || [''])[0],
        recipient: 'thomas',
        services: [],
        desiredTimeline: 'Standard',
        message: o.projectName || 'Quote request',
      }).catch(() => undefined);
    },
    setCurrentRoute,
    navigateToContactWithContext: (prefill) => {
      setContactPrefill(prefill);
      router.push('/contact');
    },
    navigateToServiceSection: (sectionId) => router.push(`/services#${sectionId}`),
    contactPrefill,
    setContactPrefill,
    isQuoteModalOpen: quote.open,
    quoteModalService: quote.service,
    quoteModalNote: quote.note,
    openQuoteModal: (service, note) => setQuote({ open: true, service, note }),
    closeQuoteModal: () => setQuote({ open: false }),
    addNewInquiry: async (data) => {
      try {
        const json = await postInquiry(data);
        return {
          success: Boolean(json.success),
          notificationSent: Boolean(json.success),
          emailConfigured: json.error !== 'EMAIL_NOT_CONFIGURED',
          error: json.success ? undefined : json.message || json.error || 'Failed to send inquiry.',
        };
      } catch {
        return { success: false, emailConfigured: true, error: 'Network error. Please try again.' };
      }
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export function useMockStore(): Store {
  const v = useContext(Ctx);
  if (!v) throw new Error('useMockStore must be used inside MockStoreProvider');
  return v;
}
