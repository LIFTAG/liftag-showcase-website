import { logTemplateCopy } from '../content/tools/logTemplate.ts'
import { planGeneratorCopy } from '../content/tools/planGenerator.ts'
import { plateCalculatorCopy } from '../content/tools/plateCalculator.ts'
import { startingWeightCopy } from '../content/tools/startingWeight.ts'
import type { ToolPageCopy } from '../content/tools/types.ts'
import type { SiteLocale } from '../types/locale.ts'
import { guideCard } from './guideData.ts'
import { localize } from './localize.ts'

export const TOOL_COPY = {
  'workout-plan-generator': planGeneratorCopy,
  'starting-weight-calculator': startingWeightCopy,
  'plate-calculator': plateCalculatorCopy,
  'workout-log-template': logTemplateCopy,
} as const satisfies Record<string, ToolPageCopy>
export type ToolSlug = keyof typeof TOOL_COPY

/** Text, links and FAQs for one tool page in one language. Import inside `useAsyncData`. */
export function toolPageData(tool: ToolSlug, locale: SiteLocale) {
  const copy: ToolPageCopy = TOOL_COPY[tool]
  return {
    ...localize({ ...copy, related: [] }, locale),
    related: copy.related.map(path => guideCard(path, locale)),
  }
}
export type ToolPageData = ReturnType<typeof toolPageData>
