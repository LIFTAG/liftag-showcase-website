<script setup lang="ts">
import { siInstagram, siReddit, siTiktok, siX, siYoutube } from 'simple-icons'
import { en, sk } from '~/i18n/messages/shell'

interface FooterLink {
  key: string
  href: string
}

const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href: localeHref, basePath } = useSiteLocale()

// With close to fifty links, the one you are already on is worth marking.
const currentPath = computed(() => basePath.value.replace(/\/+$/, '') || '/')
const current = (path: string) => path === currentPath.value ? 'page' as const : undefined

const productLinks: FooterLink[] = [
  { key: 'gyms', href: '/explore' }, { key: 'demo', href: '/demo' }, { key: 'calculator', href: '/tools/1rm-calculator' }, { key: 'exercises', href: '/exercises' }, { key: 'machines', href: '/machines' }, { key: 'lifters', href: '/for-lifters' }, { key: 'trainers', href: '/for-trainers' }, { key: 'coach', href: '/become-a-coach' }, { key: 'owners', href: '/for-gyms' }, { key: 'tags', href: '/qr-nfc-gym-tags' }, { key: 'pricing', href: '/pricing' }, { key: 'about', href: '/about' }, { key: 'press', href: '/press' }, { key: 'roadmap', href: '/#roadmap' }, { key: 'partner', href: '/contact/partner' }, { key: 'support', href: '/contact/support' },
]

const libraryLinks: FooterLink[] = [
  { key: 'muscles', href: '/muscles' }, { key: 'chest', href: '/muscles/chest' }, { key: 'back', href: '/muscles/back' }, { key: 'shoulders', href: '/muscles/shoulders' }, { key: 'quads', href: '/muscles/quadriceps' }, { key: 'hamstrings', href: '/muscles/hamstrings' }, { key: 'glutes', href: '/muscles/glutes' }, { key: 'abs', href: '/muscles/abs' }, { key: 'bench', href: '/exercises/barbell-bench-press' }, { key: 'squat', href: '/exercises/barbell-back-squat' }, { key: 'deadlift', href: '/exercises/conventional-deadlift' },
]

const guideLinks: FooterLink[] = [
  { key: 'articles', href: '/journal' }, { key: 'bestTracking', href: '/best-workout-tracking-app' }, { key: 'bestGym', href: '/best-gym-qr-nfc-app' }, { key: 'bestLogger', href: '/journal/best-workout-logger' }, { key: 'freeTracker', href: '/journal/best-free-workout-tracker' }, { key: 'vsHevy', href: '/alternatives/hevy' }, { key: 'vsStrong', href: '/vs/strong' }, { key: 'comparison', href: '/journal/strong-vs-hevy-vs-liftag' }, { key: 'logger', href: '/journal/workout-logger' }, { key: 'howTrack', href: '/journal/how-to-track-workouts' }, { key: 'powerlifting', href: '/journal/best-workout-app-for-powerlifting' }, { key: 'qrTracking', href: '/journal/qr-nfc-gym-tracking' }, { key: 'nfcTags', href: '/journal/nfc-tags-for-gym-equipment' }, { key: 'rpe', href: '/journal/what-is-rpe-lifting' }, { key: 'overload', href: '/journal/progressive-overload' }, { key: 'oneRmPaper', href: '/journal/fitbod-1rm-formula' }, { key: 'rollout', href: '/journal/gym-nfc-rollout' },
]

const legalLinks: FooterLink[] = [
  { key: 'privacy', href: '/privacy-policy' }, { key: 'terms', href: '/terms-and-conditions' }, { key: 'credits', href: '/credits' },
]

const socialLinks = [
  {
    key: 'instagram',
    href: 'https://www.instagram.com/liftag.fit/',
    aria: 'Liftag on Instagram',
    path: siInstagram.path,
  },
  {
    key: 'tiktok',
    href: 'https://www.tiktok.com/@liftag',
    aria: 'Liftag on TikTok',
    path: siTiktok.path,
  },
  {
    key: 'x',
    href: 'https://x.com/liftag_fit',
    aria: 'Liftag on X',
    path: siX.path,
  },
  {
    key: 'youtube',
    href: 'https://www.youtube.com/@liftag_fit',
    aria: 'Liftag on YouTube',
    path: siYoutube.path,
  },
  {
    key: 'reddit',
    href: 'https://www.reddit.com/r/liftag/',
    aria: 'Liftag on Reddit',
    path: siReddit.path,
  },
] as const

interface FooterGroup {
  key: 'product' | 'library' | 'journal' | 'legal'
  /** Home section: a plain link, like the entries under it. */
  anchor?: string
  /** Page: client-side navigation. */
  page?: string
  links: FooterLink[]
}

const groups: FooterGroup[] = [
  { key: 'product', anchor: '/#all-in-one', links: productLinks },
  { key: 'library', page: '/muscles', links: libraryLinks },
  { key: 'journal', page: '/journal', links: guideLinks },
  { key: 'legal', links: legalLinks },
]

const route = useRoute()
const compactHandoff = computed(() => /^\/(?:exercises|machines|muscles)(?:\/|$)/.test(route.path))
</script>

<template>
  <footer class="site-footer" :class="{ 'site-footer--compact': compactHandoff }">
    <div class="footer-row footer-lead">
      <a :href="localeHref('/')" class="footer-brand">
        <img
          src="/assets/logo.svg"
          width="38"
          height="38"
          :alt="t('shell.nav.logoAlt')"
        />
        <span class="footer-wordmark">LIFTAG</span>
      </a>
      <p class="display footer-tagline">{{ t('shell.footer.tagline') }}</p>
    </div>

    <div
      v-for="group in groups"
      :key="group.key"
      class="footer-row footer-group"
      :class="`footer-group--${group.key}`"
    >
      <div :id="`footer-${group.key}`" class="display footer-heading">
        <a v-if="group.anchor" :href="localeHref(group.anchor)">{{ t(`shell.footer.${group.key}`) }}</a>
        <NuxtLink v-else-if="group.page" :to="localeHref(group.page)">{{ t(`shell.footer.${group.key}`) }}</NuxtLink>
        <template v-else>{{ t(`shell.footer.${group.key}`) }}</template>
      </div>
      <ul class="footer-links" :aria-labelledby="`footer-${group.key}`">
        <li v-for="item in group.links" :key="item.key">
          <a :href="localeHref(item.href)" class="footer-link" :aria-current="current(item.href)">{{ t(`shell.footer.links.${item.key}`) }}</a>
        </li>
      </ul>
    </div>

    <div class="footer-base">
      <div class="footer-socials">
        <a
          v-for="social in socialLinks"
          :key="social.key"
          :href="social.href"
          class="footer-social-link"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="t(`shell.footer.social.${social.key}`)"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
            <path :d="social.path" />
          </svg>
        </a>
      </div>
      <div class="footer-badges">
        <!-- LaunchBuff go-live check: crawler looks for this product href on liftag.fit. -->
        <a
          href="https://launchbuff.com/products/liftag-q97d57"
          class="footer-badge"
          target="_blank"
          rel="noopener noreferrer"
          :title="t('shell.footer.featuredLaunchBuff')"
        >
          <img
            src="https://launchbuff.com/badge-featured-dark.svg"
            :alt="t('shell.footer.featuredLaunchBuff')"
            width="256"
            height="80"
            loading="lazy"
            decoding="async"
          />
        </a>
        <!-- Launchstag free listing: crawler looks for this product href on liftag.fit. -->
        <a
          href="https://launchstag.com/p/liftag"
          class="footer-badge"
          target="_blank"
          rel="noopener noreferrer"
          :title="t('shell.footer.featuredLaunchstag')"
        >
          <img
            src="https://launchstag.com/badge-dark.svg"
            :alt="t('shell.footer.featuredLaunchstag')"
            width="198"
            height="62"
            loading="lazy"
            decoding="async"
          />
        </a>
      </div>
      <p class="footer-stores">
        {{ t('shell.footer.available') }}
        <a :href="localeHref('/get')" class="footer-link footer-link--inline">{{ t('shell.app.mobile') }}</a>
      </p>
      <p class="footer-copy">{{ t('shell.footer.copyright') }}</p>
      <a v-if="currentPath === '/'" class="return" href="#top">
        {{ t('shell.footer.backToTop') }}
        <svg width="48" height="36" viewBox="0 0 48 36" aria-hidden="true">
          <path stroke="currentColor" fill="none" stroke-width="3" d="M24 24V4m-7 7 7-7 7 7M1 25h46" />
          <path stroke="currentColor" stroke-width="4" d="M7 19v12m5-15v18m24-18v18m5-15v12" />
        </svg>
      </a>
    </div>
  </footer>
</template>

<style scoped>
/* Same margins as SiteNav and the hero, so the page opens and closes on one
   frame. */
.site-footer {
  --footer-gutter: 20px;
  --footer-dim: color-mix(in srgb, var(--liftag-chalk) 78%, transparent);
  /* Last thing on the page, so it is what the home indicator overlaps. */
  padding:
    72px
    max(var(--footer-gutter), var(--liftag-safe-right))
    calc(28px + var(--liftag-safe-bottom))
    max(var(--footer-gutter), var(--liftag-safe-left));
  border-top: 1px solid var(--liftag-rule);
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
  font-family: var(--liftag-font-body);
  font-size: 16px;
  line-height: 1.4;
}
.site-footer--compact {
  padding-top: 40px;
}

.footer-lead {
  display: grid;
  gap: 28px;
  padding-bottom: 56px;
}
.footer-brand {
  display: flex;
  align-items: center;
  align-self: start;
  justify-self: start;
  gap: 11px;
  color: inherit;
  text-decoration: none;
}
.footer-wordmark {
  font-family: var(--liftag-font-headline);
  font-weight: 700;
  font-size: 29px;
  line-height: 1;
  letter-spacing: -0.02em;
}
.footer-tagline {
  max-width: 17em;
  font-size: clamp(27px, 2.7vw, 46px);
}

.footer-group {
  display: grid;
  gap: 14px;
  padding-block: 30px 24px;
  border-top: 1px solid var(--liftag-rule);
}
.footer-heading {
  font-size: clamp(25px, 1.95vw, 34px);
}
.footer-heading a {
  color: inherit;
}

/* Columns fill downwards, so each list still reads in order. The minimum width
   lets the track count follow the space: two on a phone, up to four on a desktop
   where every group lands on the same column edges. Journal titles are full
   phrases and need a wider track. */
.footer-links {
  --footer-track: 150px;
  margin: 0;
  padding: 0;
  columns: 2 var(--footer-track);
  column-gap: 20px;
  list-style: none;
}
.footer-group--journal .footer-links {
  --footer-track: 240px;
}
.footer-links li {
  break-inside: avoid;
}
.footer-links .footer-link {
  display: inline-block;
  max-width: 100%;
  padding-block: 9px;
}

.footer-link {
  color: var(--footer-dim);
}

/* One response for every text link: the label comes up to full chalk over a lime
   rule. */
.footer-link,
.footer-heading a {
  text-decoration: underline 2px transparent;
  text-underline-offset: 0.3em;
  transition: color 140ms ease-out, text-decoration-color 140ms ease-out;
}
/* Inside a sentence nothing but the rule says it is a link, so it shows at rest. */
.footer-link--inline {
  text-decoration-color: color-mix(in srgb, var(--liftag-chalk) 40%, transparent);
  text-decoration-thickness: 1px;
}
.footer-link:active,
.footer-link[aria-current],
.footer-heading a:active {
  color: var(--liftag-chalk);
  text-decoration-color: var(--liftag-primary);
}
@media (hover: hover) and (pointer: fine) {
  .footer-link:hover,
  .footer-heading a:hover {
    color: var(--liftag-chalk);
    text-decoration-color: var(--liftag-primary);
  }
}
.site-footer a:focus-visible {
  outline: 2px solid var(--liftag-chalk);
  outline-offset: 3px;
}

.footer-base {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px 32px;
  padding-top: 28px;
  border-top: 1px solid var(--liftag-rule);
}
/* 44px targets, pulled out so the first icon sits on the margin. */
.footer-socials {
  display: flex;
  margin-left: -11px;
}
.footer-social-link {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: var(--footer-dim);
  transition: color 140ms ease-out;
}
.footer-social-link:active {
  color: var(--liftag-primary);
}
@media (hover: hover) and (pointer: fine) {
  .footer-social-link:hover {
    color: var(--liftag-primary);
  }
}
.footer-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.footer-badge img {
  width: auto;
  height: 48px;
}
.footer-stores,
.footer-copy {
  flex-basis: 100%;
  margin: 0;
  color: var(--footer-dim);
  font-size: 14px;
}

@media (min-width: 761px) {
  .site-footer {
    --footer-gutter: 5.65vw;
  }
}
@media (min-width: 769px) {
  /* Headings hold one column down the whole directory, links the rest. */
  .footer-row {
    grid-template-columns: clamp(170px, 23vw, 400px) minmax(0, 1fr);
  }
  /* No gap: the tagline starts on the same edge as the links under it. */
  .footer-lead {
    column-gap: 0;
    padding-bottom: 76px;
  }
  .footer-group {
    gap: 0;
    padding-block: 34px;
  }
  .footer-links,
  .footer-group--journal .footer-links {
    --footer-track: 200px;
    columns: 4 var(--footer-track);
    column-gap: 32px;
  }
  /* The first link's text, not its padding, lines up with the heading. */
  .footer-links {
    margin-block: -3px -5px;
  }
  .footer-links .footer-link {
    padding-block: 5px;
  }
  .footer-badges {
    margin-left: auto;
  }
  .footer-stores,
  .footer-copy {
    flex-basis: auto;
  }
  .footer-copy {
    order: 1;
  }
  .footer-stores {
    order: 2;
    margin-left: auto;
  }
  /* Splits the base into its two lines: icons and badges, then the small print. */
  .footer-base::after {
    content: '';
    flex-basis: 100%;
  }
}
.return {
  color: var(--liftag-primary);
  display: inline-flex;
  align-items: center;
  gap: 17px;
  min-height: 48px;
  margin-left: auto;
  order: 4;
  font-weight: 640;
  text-decoration: none;
}
@media (prefers-reduced-motion: no-preference) {
  .return svg { transition: transform .38s var(--ease-out-quint); }
  .return:is(:hover, :focus-visible) svg { transform: translateY(-7px); }
}
</style>
