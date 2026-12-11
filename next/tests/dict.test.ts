import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { DICT } from '../src/i18n/dict';

const SRC = join(__dirname, '../src');
const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));

const ENTITIES: Record<string, string> = {
  amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: '\u00a0',
  bull: '•', ndash: '–', mdash: '—', middot: '·', rarr: '→', larr: '←', hellip: '…', rsquo: '’', lsquo: '‘', euro: '€',
};
const normalise = (raw: string) =>
  raw
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join(' ')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => (ENTITIES[e] ?? m));

// Text that is the same in every language (addresses, file names, brand words): no entry needed.
const SAME_EVERYWHERE = /@|\.(dwg|pdf|jpg|png)$|_|^LS MEDIA$|^LS Media$|^[\d\s.,€%+–-]+$/;

// All literal <Tr>…</Tr> children in the source.
const used = new Map<string, string>();
for (const file of walk(SRC).filter((f) => f.endsWith('.tsx'))) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/<Tr>([^<{}]+)<\/Tr>/g)) {
    const key = normalise(m[1]);
    if (/\p{L}{2}/u.test(key) && !SAME_EVERYWHERE.test(key)) used.set(key, file.replace(SRC, 'src'));
  }
}

describe('page dictionary (nl, es)', () => {
  test('every <Tr> text in the source has a Dutch and a Spanish translation', () => {
    const missing = [...used].filter(([k]) => !DICT[k]).map(([k, f]) => `${f}: ${k.slice(0, 70)}`);
    expect(missing).toEqual([]);
  });

  test('no entry has an empty translation', () => {
    const empty = Object.entries(DICT).filter(([, v]) => !v.nl.trim() || !v.es.trim()).map(([k]) => k);
    expect(empty).toEqual([]);
  });

  test('translations keep the numbers and amounts of the English text', () => {
    // "€44.95" becomes "€ 44,95" or "44,95 €": compare the digits only, ignoring decimal separators and word order.
    const digits = (s: string) => (s.replace(/(\d)[.,](\d)/g, '$1$2').match(/\d+/g) || []).sort().join(',');
    const changed = Object.entries(DICT)
      .filter(([k, v]) => digits(k) !== digits(v.nl) || digits(k) !== digits(v.es))
      .map(([k]) => k.slice(0, 60));
    expect(changed).toEqual([]);
  });
});
