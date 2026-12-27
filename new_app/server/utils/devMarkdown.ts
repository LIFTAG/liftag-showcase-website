import { devApi } from '../../content/dev/api.ts'
import { devGuide } from '../../content/dev/guide.ts'
import { devService } from '../../content/dev/service.ts'
import { en, sk } from '../../i18n/messages/dev.ts'
import type { SiteLocale } from '../../types/locale.ts'
import { DEV_PAGES } from '../../utils/devPages.ts'
import { devSandboxOpenApiPath, devSandboxScenarios } from '../../utils/devSandbox.ts'
import { absoluteUrl } from '../../utils/seoSchema.ts'
import { siteLocalePath } from '../../utils/siteLocale.ts'

const labels = {
  en: {
    source: 'Original page', example: 'Example',
    sandbox: 'Read-only gym API examples',
    limits: 'These GET requests return fictional data. They require no credentials and cannot open a gate or reserve a place.',
    scenarios: { valid: 'Valid pass', expired: 'Expired pass', wrongClub: 'Pass for another club', classes: 'Class availability' },
  },
  sk: {
    source: 'Pôvodná stránka', example: 'Príklad',
    sandbox: 'Ukážky API pre fitká iba na čítanie',
    limits: 'Tieto požiadavky GET vrátia fiktívne údaje. Nevyžadujú prihlasovacie údaje, neotvoria turniket ani nerezervujú miesto na lekcii.',
    scenarios: { valid: 'Platná permanentka', expired: 'Permanentka po skončení platnosti', wrongClub: 'Permanentka pre inú pobočku', classes: 'Voľné miesta na lekciách' },
  },
}

/** Render from the same public content as the Nuxt pages. No form values or request data. */
export function devMarkdown(page: keyof typeof DEV_PAGES, locale: SiteLocale): string {
  const text = labels[locale]
  const ui = locale === 'sk' ? sk : en
  const service = devService[locale]
  const guide = devGuide[locale]
  const api = devApi[locale]
  const copy = { service, guide, api }[page]
  const link = (label: string, path: string) => `[${label}](${absoluteUrl(siteLocalePath(path, locale))})`
  const blocks = [
    `# ${'heading' in copy ? copy.heading : copy.title}`,
    link(text.source, DEV_PAGES[page].path),
    copy.intro,
  ]

  if (page === 'api') {
    for (const area of api.areas) blocks.push(`## ${area.title}`, area.body)
    blocks.push(
      `## ${text.sandbox}`, text.limits,
      devSandboxScenarios.map(({ id, path }) => `- GET ${link(text.scenarios[id], path)}`).join('\n'),
      link('OpenAPI (JSON)', devSandboxOpenApiPath),
    )
  } else if (page === 'guide') {
    blocks.push(`${link('LIFTAG', '/about')} · ${DEV_PAGES.guide.published}`)
    blocks.push(`## ${guide.comparison}`, guide.situation)
    for (const section of guide.sections) {
      blocks.push(`## ${section.title}`, section.body, section.points.map(point => `- ${point}`).join('\n'))
    }
    blocks.push(`## ${ui.guideCost}`, ui.guideExplain, `${ui.guideHours}: ${ui.guideFormula}`, ui.guideLimit)
    blocks.push(`## ${ui.guideBriefs}`)
    for (const example of guide.examples) blocks.push(`### ${example.title}`, example.body)
  } else {
    blocks.push(`## ${ui.services}`)
    for (const item of service.services) {
      blocks.push(`### ${item.title}`, item.body, `**${text.example}** · ${item.example}`)
    }
    blocks.push(`## ${ui.proofTitle}`, ui.proofIntro)
    for (const item of service.proof) blocks.push(`### ${link(item.title, item.path)}`, item.body)
    blocks.push(`## ${ui.processTitle}`)
    for (const step of service.steps) blocks.push(`### ${step.title}`, step.body)
  }
  if (copy.faq.length) {
    blocks.push(`## ${ui.faq}`)
    for (const item of copy.faq) blocks.push(`### ${item.question}`, item.answer)
  }
  if (page !== 'service') blocks.push(link('LIFTAG Dev', DEV_PAGES.service.path))
  if (page !== 'api') blocks.push(link(ui.tryApi, DEV_PAGES.api.path))
  if (page !== 'guide') blocks.push(link(guide.heading, DEV_PAGES.guide.path))
  blocks.push(link(ui.brief, `${DEV_PAGES.service.path}#brief`))
  return blocks.join('\n\n') + '\n'
}
