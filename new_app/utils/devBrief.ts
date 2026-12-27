import type { SiteLocale } from '../types/locale.ts'

export const DEV_PROJECTS = ['member', 'staff', 'sync', 'access', 'other'] as const
export const DEV_LOCATIONS = ['1', '2-5', '6+', 'unsure'] as const
export const DEV_LIMITS = { name: 120, email: 254, gym: 160, brief: 3000 } as const
export type DevProject = typeof DEV_PROJECTS[number]
export type DevBrief = Record<keyof typeof DEV_LIMITS, string> & {
  project: DevProject
  locations: typeof DEV_LOCATIONS[number]
}
export type DevErrors = Partial<Record<keyof typeof DEV_LIMITS, 'required' | 'length' | 'invalidEmail' | 'short' | 'singleLine'>>

const channels = ['linkedin', 'facebook', 'newsletter'] as const
const variants = ['member', 'staff', 'sync', 'access', 'decision'] as const
export type DevCampaign =
  | { channel: typeof channels[number], variant: typeof variants[number] }
  | { channel: 'unattributed', variant: 'none' }

// Keep arbitrary URL text (including duplicate values) out of analytics, emails and links.
export function devCampaign(query: Record<string, unknown>, optOut = false): DevCampaign {
  if (!optOut && query.utm_campaign === 'liftag_dev') {
    const channel = channels.find(value => value === query.utm_source)
    const variant = variants.find(value => value === query.utm_content)
    if (channel && variant && query.utm_medium === (channel === 'newsletter' ? 'email' : 'organic_social'))
      return { channel, variant }
  }
  return { channel: 'unattributed', variant: 'none' }
}

export function devQuery(campaign: DevCampaign, example?: DevProject) {
  const params = new URLSearchParams()
  if (campaign.channel !== 'unattributed') {
    params.set('utm_source', campaign.channel)
    params.set('utm_medium', campaign.channel === 'newsletter' ? 'email' : 'organic_social')
    params.set('utm_campaign', 'liftag_dev')
    params.set('utm_content', campaign.variant)
  }
  if (example && example !== 'other') params.set('example', example)
  return params.size ? '?' + params : ''
}

export function validateDevBrief(fields: DevBrief): DevErrors {
  const errors: DevErrors = {}
  for (const key of ['name', 'email', 'gym', 'brief'] as const) {
    const value = fields[key].trim()
    if (!value) errors[key] = 'required'
    else if (value.length > DEV_LIMITS[key]) errors[key] = 'length'
    else if (key !== 'brief' && /[\r\n]/.test(value)) errors[key] = 'singleLine'
    else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors[key] = 'invalidEmail'
    else if (key === 'brief' && value.length < 10) errors[key] = 'short'
  }
  return errors
}

// Also consumed as plain text by tools/liftag-dev/inbox.mjs. Free text is always last.
export function devPayload(fields: DevBrief, turnstileToken: string, locale: SiteLocale, campaign: DevCampaign) {
  const subject = 'LIFTAG Dev project enquiry'
  return {
    name: fields.name.trim(),
    email: fields.email.trim(),
    subject,
    message: [
      subject,
      'Language: ' + locale,
      'Channel: ' + campaign.channel,
      'Variant: ' + campaign.variant,
      'Project: ' + fields.project,
      'Locations: ' + fields.locations,
      'Gym: ' + fields.gym.trim(),
      '',
      'Brief:',
      fields.brief.trim(),
    ].join('\n'),
    turnstileToken,
  }
}
