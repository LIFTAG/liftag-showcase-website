import type { MaybeRefOrGetter } from 'vue'
import type { DiscoveryLocale } from '~/types/discovery'
import { discoveryCopy } from '~/utils/discoveryCopy'
import { siteBasePath, siteCanonicalPath, siteLocalePath, siteLocaleAlternates, siteLocaleFontPreloads, isLocalizedSitePath } from '~/utils/siteLocale'
import { DEFAULT_OG_IMAGE, SITE_URL, liftagBreadcrumbs } from '~/utils/seoSchema'

interface DiscoverySeoOptions {
  name: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  locale: MaybeRefOrGetter<DiscoveryLocale>
  photo?: MaybeRefOrGetter<string | null | undefined>
  kind?: 'gym' | 'profile' | 'page'
  /** Extra schema.org fields merged into the page's primary entity. */
  details?: MaybeRefOrGetter<Record<string, unknown>>
  parents?: MaybeRefOrGetter<{ name: string; path: string }[]>
  canonicalPath?: MaybeRefOrGetter<string>
  /** Opt individual query variants out of indexing while keeping links crawlable. */
  noindex?: MaybeRefOrGetter<boolean | undefined>
}

export function useDiscoverySeo(options: DiscoverySeoOptions) {
  const { name, description, locale, photo, details, parents, canonicalPath, noindex, kind = 'page' } = options
  const route = useRoute()
  const canonical = computed(() => {
    const target = new URL(toValue(canonicalPath) ?? route.path, SITE_URL)
    if (isLocalizedSitePath(target.pathname)) {
      return siteCanonicalPath(`${target.pathname}${target.search}`, toValue(locale))
    } else target.searchParams.set('lang', toValue(locale))
    return `${target.pathname}${target.search}`
  })
  const url = computed(() => `${SITE_URL}${canonical.value}`)
  const alternates = computed(() => isLocalizedSitePath(route.path)
    ? siteLocaleAlternates(canonical.value)
    : (['en', 'sk', 'x-default'] as const).map(lang => ({
      hreflang: lang,
      path: canonical.value.replace(/([?&])lang=(en|sk)/, `$1lang=${lang === 'sk' ? 'sk' : 'en'}`),
    })))
  useSeoMeta({
    title: () => `${toValue(name)} | LIFTAG`,
    description: () => toValue(description),
    robots: () => toValue(noindex)
      ? 'noindex,follow'
      : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
    ogType: 'website',
    ogSiteName: 'LIFTAG',
    ogTitle: () => `${toValue(name)} | LIFTAG`,
    ogDescription: () => toValue(description),
    ogUrl: () => url.value,
    ogImage: () => toValue(photo) ?? DEFAULT_OG_IMAGE,
    ogLocale: () => (toValue(locale) === 'sk' ? 'sk_SK' : 'en_US'),
    twitterCard: 'summary_large_image',
    twitterTitle: () => `${toValue(name)} | LIFTAG`,
    twitterDescription: () => toValue(description),
    twitterImage: () => toValue(photo) ?? DEFAULT_OG_IMAGE,
  })
  useHead(() => {
    const copy = discoveryCopy(toValue(locale))
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': kind === 'gym' ? 'ExerciseGym' : kind === 'profile' ? 'ProfilePage' : 'WebPage',
          name: toValue(name),
          description: toValue(description),
          url: url.value,
          ...(kind === 'gym' ? {} : { inLanguage: toValue(locale) }),
          ...(toValue(photo) ? { image: toValue(photo) } : {}),
          ...(kind === 'profile'
            ? { mainEntity: { '@type': 'Person', name: toValue(name), url: url.value } }
            : {}),
          ...toValue(details),
        },
        liftagBreadcrumbs([
          { name: 'LIFTAG', path: siteLocalePath('/', toValue(locale)) },
          ...(siteBasePath(route.path) === '/explore'
            ? []
            : [{ name: copy.explore, path: siteLocalePath('/explore', toValue(locale)) }]),
          ...(toValue(parents) ?? []),
          { name: toValue(name), path: url.value },
        ]),
      ],
    }
    return {
      htmlAttrs: { lang: toValue(locale) },
      link: [
        { rel: 'canonical', href: url.value },
        ...alternates.value.map(item => ({ rel: 'alternate', hreflang: item.hreflang, href: `${SITE_URL}${item.path}` })),
        ...siteLocaleFontPreloads(toValue(locale)).map((href) => ({
          rel: 'preload' as const,
          as: 'font' as const,
          type: 'font/woff2',
          crossorigin: '' as const,
          href,
        })),
      ],
      script: [
        {
          key: 'discovery-schema',
          type: 'application/ld+json',
          innerHTML: JSON.stringify(schema).replaceAll('<', '\\u003c'),
        },
      ],
    }
  })
}
