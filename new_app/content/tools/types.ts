import type { SiteLocale } from '../../types/locale.ts'
import type { LocalizedText } from '../../types/training.ts'
import type { GuideFaq } from '../machineGuide/types.ts'

/** Search copy and the text below a tool. Labels inside the tool live in `i18n/messages`. */
export interface ToolPageCopy {
  seoTitle: LocalizedText
  description: LocalizedText
  h1: LocalizedText
  /** Answers the query on its own. */
  lead: LocalizedText
  /** Trusted HTML; internal links use unprefixed paths. */
  sections: { heading: LocalizedText, html: LocalizedText }[]
  faqs: Record<SiteLocale, GuideFaq[]>
  sources: { label: string, url: string }[]
  /** Unprefixed paths of the most useful next pages. */
  related: string[]
}
