'use client';
import type { ReactNode } from 'react';
import { useLanguage } from '../../context/LanguageContext';

// A sentence with named holes, e.g. "Thank you, {name}. We received {service}."
// The whole sentence is translated at once (word order differs per language); each hole is filled
// with the given node and can be styled with `holeClassName`.
export function Trf({
  template,
  vars,
  holeClassName = {},
}: {
  template: string;
  vars: Record<string, ReactNode>;
  holeClassName?: Record<string, string>;
}) {
  const { tr } = useLanguage();
  const parts = tr(template).split(/\{(\w+)\}/);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <span key={i} className={holeClassName[p]}>
            {vars[p]}
          </span>
        ) : (
          p
        ),
      )}
    </>
  );
}
