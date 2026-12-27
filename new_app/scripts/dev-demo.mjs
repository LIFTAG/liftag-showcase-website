// An offline sales demo for file://, built from the same Vue components as /dev.
// Only these sample data, assets and controls are included. No Nuxt app, analytics,
// production API, form or private workspace content is loaded into the document.
import { readFileSync, writeFileSync, renameSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { createRequire } from 'node:module'
import ts from 'typescript'
import { parse, compileScript, compileStyle } from 'vue/compiler-sfc'
import { workspacePath } from '../../tools/liftag-dev/workspace.mjs'
import { devService } from '../content/dev/service.ts'
import { devGuide } from '../content/dev/guide.ts'
import { DEV_PROJECTS } from '../utils/devBrief.ts'
import { devSandboxScenarios } from '../utils/devSandbox.ts'
import { en, sk } from '../i18n/messages/dev.ts'

const { values } = parseArgs({ options: { workspace: { type: 'string' } } })
const out = workspacePath(values.workspace)
const require = createRequire(import.meta.url)
const root = fileURLToPath(new URL('../', import.meta.url))
const read = file => readFileSync(join(root, file), 'utf8')
const dataURI = (path, type) => `data:${type};base64,${readFileSync(join(root, 'public', path)).toString('base64')}`
const styles = [read('assets/css/dev.css').replace(/url\('\/(assets\/fonts\/archivo-[a-z-]+\.woff2)'\)/g,
  (_, file) => `url('${dataURI(file, 'font/woff2')}')`)]
const photos = ['river-club', 'river-plan', 'river-orbit', 'club-studio-detail', 'club-desk-detail',
  'club-entry-detail', 'club-floor-detail'].map(name => '/images/dev/' + name + '.webp')
const assets = Object.fromEntries(photos.map(path => [path, dataURI(path, 'image/webp')]))
const checks = devSandboxScenarios.filter(item => item.id !== 'classes').map(({ id, path }) => ({
  id, data: JSON.parse(read('content' + path)),
}))
const languages = { en, sk }
const copy = Object.fromEntries(Object.keys(languages).map(locale => {
  const { intro, services } = devService[locale]
  return [locale, { text: languages[locale], service: { intro, services }, briefs: devGuide[locale].examples }]
}))

// Precompile templates so the viewer needs neither an evaluator nor Vue's compiler.
// Template-only components get an empty setup block for the same inline compiler.
function component(name) {
  const filename = name === 'RiverClub' ? '../tools/liftag-dev/RiverClub.vue' : `components/dev/${name}.vue`
  let source = read(filename)
  if (!source.includes('<script')) source = '<script setup lang="ts">defineOptions({})</script>\n' + source
  // The model has fixed image addresses. The service photos use a bound expression.
  source = source.replace(/<img\b[^>]*>/gs, tag => tag
    .replace(/ :src="([^"]+)"/g, ' :src="$image($1)"')
    .replace(/ src="(\/images\/dev\/[^"]+)"/g, ` :src="$image('$1')"`))
  const { descriptor, errors } = parse(source, { filename })
  if (errors.length) throw errors[0]
  const id = 'data-v-' + name.toLowerCase()
  const compiled = compileScript(descriptor, {
    id, inlineTemplate: true, templateOptions: { transformAssetUrls: false },
  })
  for (const style of descriptor.styles) {
    const result = compileStyle({ filename, id, scoped: style.scoped, source: style.content })
    if (result.errors.length) throw result.errors[0]
    styles.push(result.code)
  }
  return `const ${name} = ${moduleCode(compiled.content)}.default
    ${descriptor.styles.some(style => style.scoped) ? name + '.__scopeId = ' + JSON.stringify(id) : ''}`
}

// Give each precompiled file its own lexical scope and a tiny fixed import map.
// The controller uses exactly the same image as the interactive studio.
function moduleCode(source) {
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, removeComments: true },
  }).outputText
  return `((exports) => {${js}\nreturn exports})({})`
}
const shared = ['DevWordmark', 'DevArrow', 'DevApiLane', 'DevClassDemo', 'DevClubModel', 'DevHero', 'DevServices']
const components = [...shared, 'RiverClub'].map(component).join('\n')
const camera = read('composables/useClubCamera.ts').replace("'/images/dev/river-orbit.webp'", "offlineImage('/images/dev/river-orbit.webp')")
const runtime = readFileSync(require.resolve('vue/dist/vue.runtime.global.prod.js'), 'utf8')
const script = `
;(() => {
  const { createApp, computed, useId, useTemplateRef, nextTick, onMounted, onBeforeUnmount,
    watch, shallowRef, h } = Vue
  const files = { vue: Vue, '~/utils/devBrief': { DEV_PROJECTS: ${JSON.stringify(DEV_PROJECTS)} } }
  function require(name) {
    if (!Object.hasOwn(files, name)) throw new Error('Unsupported offline import ' + name)
    return files[name]
  }
  const images = ${JSON.stringify(assets)}
  const offlineImage = path => {
    if (!Object.hasOwn(images, path)) throw new Error('Missing local image ' + path)
    return images[path]
  }
  const copy = ${JSON.stringify(copy)}
  const checks = ${JSON.stringify(checks)}
  const lang = shallowRef(location.hash === '#en' || (location.hash !== '#sk' && !/^(sk|cs)/i.test(navigator.language)) ? 'en' : 'sk')
  const useDevText = () => key => copy[lang.value].text[key]
  const useDevLinks = () => ({ api: '' })
  files['~/utils/devClub'] = ${moduleCode(read('utils/devClub.ts'))}
  const { useDevClub } = ${moduleCode(read('composables/useDevClub.ts'))}
  const { useDevReady } = ${moduleCode(read('composables/useDevReady.ts'))}
  const { useClubCamera } = ${moduleCode(camera)}
  ${components}
  watch(lang, value => { document.documentElement.lang = value }, { immediate: true })
  const app = createApp({
    render: () => h(RiverClub, { locale: lang.value, service: copy[lang.value].service,
      briefs: copy[lang.value].briefs, checks, onLanguage: () => { lang.value = lang.value === 'en' ? 'sk' : 'en' },
    }),
  })
  for (const [name, view] of Object.entries({${shared.join(',')}})) app.component(name, view)
  app.config.globalProperties.$image = offlineImage
  app.mount('#app')
})()`

const document = `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; base-uri 'none'; form-action 'none'">
<meta name="robots" content="noindex"><title>River Club · LIFTAG Dev</title>
<style>${styles.join('\n')}</style></head><body>
<div id="app"><noscript>Enable JavaScript for the offline demo. Na spustenie ukážky zapnite JavaScript.</noscript></div>
<script>${(runtime + script).replace(/<\/script/gi, '<\\/script')}</script>
<!--
${read('public/assets/fonts/archivo-OFL.txt').replaceAll('--', '- -')}
${readFileSync(join(root, 'node_modules/vue/LICENSE'), 'utf8').replaceAll('--', '- -')}
-->
</body></html>`
const target = join(out, 'river-club.html')
const temp = target + '.' + process.pid + '.tmp'
try {
  writeFileSync(temp, document, { flag: 'wx' })
  renameSync(temp, target)
} finally {
  rmSync(temp, { force: true })
}
console.log(target, Buffer.byteLength(document), 'bytes')
