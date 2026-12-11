'use client';
import { useLanguage } from '../../context/LanguageContext';

// "3 visuals" / "1 visual": the count plus the translated singular or plural noun.
export function Pl({ n, one, many }: { n: number; one: string; many: string }) {
  const { tr } = useLanguage();
  return <>{n} {tr(n === 1 ? one : many)}</>;
}
