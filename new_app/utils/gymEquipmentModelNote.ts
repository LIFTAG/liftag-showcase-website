import type { DiscoveryLocale } from '../types/discovery.ts'

// The Fitness V.N.GYM inventory was identified from footage. Scope the note to
// the location so it survives URL/name changes and doesn't label other gyms.
const FITNESS_VN_GYM_ID = '79f55d38-5d91-40b1-afb5-7783c689642b'

export function gymEquipmentModelNote(gymId: string, locale: DiscoveryLocale): string | undefined {
  if (gymId !== FITNESS_VN_GYM_ID) return undefined
  return locale === 'sk'
    ? 'Označenia modelov vychádzajú zo záberov z fitka. Presný model sa môže líšiť.'
    : 'Model names are estimates based on gym footage. The exact model may differ.'
}
