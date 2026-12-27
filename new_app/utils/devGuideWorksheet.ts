import type { DevGuide } from '../content/dev/guide.ts'
import { en, sk } from '../i18n/messages/dev.ts'
import type { SiteLocale } from '../types/locale.ts'
import { DEV_PAGES } from './devPages.ts'
import { absoluteUrl } from './seoSchema.ts'
import { siteLocalePath } from './siteLocale.ts'

export interface GuideMonth {
  minutes: number
  days: number
  clubs: number
  pilot: number | null
}

export const exampleMonth: GuideMonth = { minutes: 15, days: 26, clubs: 2, pilot: null }

// Calculate in minutes, including when a pilot takes longer. Never subtract
// rounded hour values or infer a saving from the size of the original task.
export function staffTime({ minutes, days, clubs, pilot }: GuideMonth) {
  const total = days * clubs * minutes
  const compared = pilot === null ? null : days * clubs * pilot
  return { total, compared, difference: compared === null ? null : compared - total }
}

export function duration(minutes: number, locale: SiteLocale) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  const formatted = new Intl.NumberFormat(locale).format(hours)
  return [hours || !rest ? `${formatted} h` : '', rest ? `${rest} min` : ''].filter(Boolean).join(' ')
}

export function pilotChange(change: number, trial: DevGuide['trial'], locale: SiteLocale) {
  if (!change) return trial.equal
  return `${duration(Math.abs(change), locale)} ${change < 0 ? trial.fewer : trial.more}`
}

/** A local snapshot for the supplier meeting. No browser URL or form inputs. */
export function supplierWorksheet(copy: DevGuide, locale: SiteLocale, checks: string[], month: GuideMonth) {
  const ui = locale === 'sk' ? sk : en
  const { total, compared, difference } = staffTime(month)
  const lines = [
    copy.document,
    absoluteUrl(siteLocalePath(DEV_PAGES.guide.path, locale)),
    '', copy.notes, '_____________________________________________',
    '', copy.comparison, copy.situation,
  ]
  for (const [i, section] of copy.sections.entries()) {
    lines.push('', section.title, section.body)
    for (const [j, item] of section.points.entries()) {
      lines.push(`[${checks.includes(`${i}.${j}`) ? 'x' : ' '}] ${item}`)
    }
  }
  lines.push('', ui.guideCost, ui.guideExplain,
    `${ui.guideMinutes}    ${month.minutes}`,
    `${ui.guideDays}    ${month.days}`,
    `${ui.guideClubs}    ${month.clubs}`,
    `${copy.trial.current}    ${duration(total, locale)}`)
  if (compared !== null && difference !== null) {
    lines.push(`${copy.trial.minutes}    ${month.pilot}`,
      `${copy.trial.compared}    ${duration(compared, locale)}`,
      pilotChange(difference, copy.trial, locale))
  } else {
    lines.push(ui.guideLimit)
  }
  lines.push('', copy.followUp, '_____________________________________________', '', '')
  return lines.join('\r\n')
}
