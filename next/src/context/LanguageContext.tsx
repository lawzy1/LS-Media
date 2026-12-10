'use client';
import React, { createContext, useContext } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '../i18n/navigation';
import { DICT as PAGE_DICT } from '../i18n/dict';

export type Language = 'EN' | 'NL' | 'ES';

export interface LanguageInfo {
  code: Language;
  label: string;
  nativeName: string;
  region: string;
  flag: string;
}

export const LANGUAGES: Record<Language, LanguageInfo> = {
  EN: {
    code: 'EN',
    label: 'English',
    nativeName: 'English',
    region: 'International',
    flag: '🇬🇧',
  },
  NL: {
    code: 'NL',
    label: 'Dutch',
    nativeName: 'Nederlands',
    region: 'Nederland & België',
    flag: '🇳🇱',
  },
  ES: {
    code: 'ES',
    label: 'Spanish',
    nativeName: 'Español',
    region: 'España',
    flag: '🇪🇸',
  },
};

interface Translations {
  [key: string]: {
    EN: string;
    NL: string;
    ES: string;
  };
}

const DICTIONARY: Translations = {
  'nav.services': {
    EN: 'Services',
    NL: 'Diensten',
    ES: 'Servicios',
  },
  'nav.allServices': {
    EN: 'All services',
    NL: 'Alle diensten',
    ES: 'Todos los servicios',
  },
  'nav.overview': {
    EN: 'Overview',
    NL: 'Overzicht',
    ES: 'Resumen',
  },
  'nav.rendering3d': {
    EN: '3D Rendering',
    NL: '3D Visualisatie',
    ES: 'Renders 3D',
  },
  'nav.photoVideoEditing': {
    EN: 'Photo & Video Editing',
    NL: 'Foto- & Videobewerking',
    ES: 'Edición de Foto y Vídeo',
  },
  'nav.archAnimation': {
    EN: 'Architectural Animation',
    NL: 'Architecturale Animatie',
    ES: 'Animación Arquitectónica',
  },
  'nav.portfolio': {
    EN: 'Portfolio',
    NL: 'Portfolio',
    ES: 'Portafolio',
  },
  'nav.pricing': {
    EN: 'Pricing',
    NL: 'Prijzen',
    ES: 'Tarifas',
  },
  'nav.brochure': {
    EN: 'Brochure',
    NL: 'Brochure',
    ES: 'Catálogo',
  },
  'nav.about': {
    EN: 'About',
    NL: 'Over ons',
    ES: 'Sobre nosotros',
  },
  'nav.contact': {
    EN: 'Contact',
    NL: 'Contact',
    ES: 'Contacto',
  },
  'nav.login': {
    EN: 'Log in',
    NL: 'Inloggen',
    ES: 'Iniciar sesión',
  },
  'nav.getQuote': {
    EN: 'Get a quote',
    NL: 'Offerte aanvragen',
    ES: 'Pedir presupuesto',
  },
  'nav.clientPortal': {
    EN: 'Client Portal',
    NL: 'Klantenportaal',
    ES: 'Portal de clientes',
  },
  'hero.eyebrow': {
    EN: 'SELECTED WORK',
    NL: 'GESELECTEERD WERK',
    ES: 'TRABAJOS SELECCIONADOS',
  },
  'hero.portfolio': {
    EN: 'Portfolio',
    NL: 'Portfolio',
    ES: 'Portafolio',
  },
  'hero.intro': {
    EN: 'Architectural visuals and property marketing for extraordinary places.',
    NL: 'Architecturale visualisaties en vastgoedmarketing voor bijzondere plekken.',
    ES: 'Visuales arquitectónicas y marketing inmobiliario para lugares extraordinarios.',
  },
  'hero.sub': {
    EN: "Explore selected works we've brought to life over the years.",
    NL: "Bekijk geselecteerde werken die we door de jaren heen tot leven hebben gebracht.",
    ES: "Explora trabajos seleccionados a los que hemos dado vida a lo largo de los años.",
  },
  'hero.countries': {
    EN: 'SPAIN / BELGIUM / NETHERLANDS',
    NL: 'SPANJE / BELGIË / NEDERLAND',
    ES: 'ESPAÑA / BÉLGICA / PAÍSES BAJOS',
  },
  'cta.readyTitle': {
    EN: 'Have an upcoming property project?',
    NL: 'Heeft u een nieuw vastgoedproject?',
    ES: '¿Tienes un próximo proyecto inmobiliario?',
  },
  'cta.readySub': {
    EN: 'Share your plans, CAD drawings or visual references. We will prepare a tailored proposal within 24 hours.',
    NL: 'Deel uw plannen, CAD-tekeningen of referenties. Wij bezorgen u binnen 24 uur een voorstel op maat.',
    ES: 'Comparte tus planos, dibujos CAD o referencias. Prepararemos una propuesta personalizada en 24 horas.',
  },
  'cta.requestProposal': {
    EN: 'Request a project proposal',
    NL: 'Projectvoorstel aanvragen',
    ES: 'Solicitar propuesta de proyecto',
  },
  'cta.viewBrochure': {
    EN: 'View brochure',
    NL: 'Bekijk brochure',
    ES: 'Ver catálogo',
  },
  'modal.deliverables': {
    EN: 'Deliverables & Scope',
    NL: 'Opleveringen & Scope',
    ES: 'Entregables y Alcance',
  },
  'modal.prevProject': {
    EN: 'Previous project',
    NL: 'Vorig project',
    ES: 'Proyecto anterior',
  },
  'modal.nextProject': {
    EN: 'Next project',
    NL: 'Volgend project',
    ES: 'Siguiente proyecto',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, defaultText?: string) => string;
  /** Translate an English source string with the page dictionary; falls back to the English text. */
  tr: (text: string) => string;
  languages: LanguageInfo[];
  currentLanguageInfo: LanguageInfo;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const language = locale.toUpperCase() as Language;

  // The URL owns the language (/en, /nl, /es): switching navigates to the same page in the other locale.
  const setLanguage = (lang: Language) => {
    router.replace(pathname, { locale: lang.toLowerCase() as 'en' | 'nl' | 'es' });
  };

  const t = (key: string, defaultText?: string): string => {
    const entry = DICTIONARY[key];
    if (entry && entry[language]) {
      return entry[language];
    }
    return defaultText || key;
  };

  const tr = (text: string): string => {
    if (language === 'EN') return text;
    const e = PAGE_DICT[text];
    return (e && e[language === 'NL' ? 'nl' : 'es']) || text;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        tr,
        languages: Object.values(LANGUAGES),
        currentLanguageInfo: LANGUAGES[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
