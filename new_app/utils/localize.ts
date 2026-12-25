import type { SiteLocale } from '../types/locale.ts'

/** The same data with every `{ en, sk }` pair replaced by one language. */
export type Localized<T> = T extends { en: infer English, sk: unknown }
  ? English
  : T extends object ? { [K in keyof T]: Localized<T[K]> } : T

/**
 * Pages send only the visitor's language to the browser, so bilingual data is
 * flattened while the page renders on the server.
 */
export function localize<T>(value: T, locale: SiteLocale): Localized<T> {
  if (Array.isArray(value)) return value.map(item => localize(item, locale)) as Localized<T>
  if (value === null || typeof value !== 'object') return value as Localized<T>
  if ('en' in value && 'sk' in value) return value[locale] as Localized<T>
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, locale)])) as Localized<T>
}
