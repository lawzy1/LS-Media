'use client';
import { useLanguage } from '../../context/LanguageContext';

// Renders its English text in the current language (from the URL). Plain string in, plain text out.
export function Tr({ children }: { children?: string | number | null }) {
  const { tr } = useLanguage();
  if (typeof children !== 'string') return <>{children}</>;
  return <>{tr(children)}</>;
}
