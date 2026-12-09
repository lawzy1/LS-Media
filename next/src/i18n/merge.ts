export type Messages = Record<string, unknown>;

// Missing nl/es keys fall back to English text instead of printing a raw key.
export function merge(base: Messages, over: Messages): Messages {
  const out: Messages = { ...base };
  for (const [k, v] of Object.entries(over)) {
    const b = out[k];
    out[k] =
      v && typeof v === 'object' && b && typeof b === 'object'
        ? merge(b as Messages, v as Messages)
        : v;
  }
  return out;
}
