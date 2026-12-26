<script setup lang="ts">
// The consumer manifest starts at the workout app's home page. Keep it and
// the iOS installation banner off the independent B2B pages, including SSR.
const route = useRoute()
useHead(() => route.meta.layout === 'dev' ? {
  meta: [
    { name: 'application-name', content: 'LIFTAG Dev' },
    { name: 'referrer', content: 'strict-origin', tagPriority: 'critical' },
  ],
} : {
  meta: [
    { name: 'application-name', content: 'LIFTAG' },
    { name: 'apple-itunes-app', content: 'app-id=6761140080' },
  ],
  link: [{ rel: 'manifest', href: '/site.webmanifest' }],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
