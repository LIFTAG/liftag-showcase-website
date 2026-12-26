import { devSeo, type LiftagDevSeoInput } from '~/utils/devSeo'

export function useLiftagDevSeo(input: () => LiftagDevSeoInput): void {
  const { locale } = useSiteLocale()
  const page = computed(() => devSeo(locale.value, input()))
  useLiftagSeo(() => page.value.meta)
  useLiftagStructuredData(() => page.value.graph)
  useHead(() => ({
    link: [
      { rel: 'alternate', type: 'text/markdown', href: page.value.markdown },
      ...(page.value.openapi ? [{ rel: 'service-desc', type: 'application/json', href: page.value.openapi }] : []),
    ],
  }))
}
