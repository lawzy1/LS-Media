// English source text -> translations. The key is the exact English string shown on the page
// (JSX whitespace already collapsed). A missing entry falls back to English, never to a raw key.
// Brand names and proper nouns stay as-is by simply having no entry.
export type Entry = { nl: string; es: string };
import { DICT_HOME } from './dict.home';
import { DICT_PAGES } from './dict.pages';
import { DICT_PHASE3 } from './dict.phase3';

export const DICT: Record<string, Entry> = { ...DICT_HOME, ...DICT_PAGES, ...DICT_PHASE3 };
