import { describe, expect, test } from 'vitest';
import { merge } from '../src/i18n/merge';

describe('message fallback', () => {
  test('AC-1 a key missing in nl falls back to the English text', () => {
    const en = { home: { title: 'Title', lead: 'Lead' } };
    const nl = { home: { title: 'Titel' } };
    expect(merge(en, nl)).toEqual({ home: { title: 'Titel', lead: 'Lead' } });
  });

  test('AC-1 a locale with no messages returns English unchanged', () => {
    const en = { a: 'x' };
    expect(merge(en, {})).toEqual(en);
  });
});
