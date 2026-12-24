// From new_app, run node scripts/render-training-props.mjs with Playwright Chromium installed.
import { mkdir, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { chromium } from '@playwright/test'
import sharp from 'sharp'

// Resolve the build tool through Nuxt, so pnpm's isolated node_modules also works.
const require = createRequire(import.meta.url)
const { build } = createRequire(require.resolve('nuxt/kit'))('esbuild')
const { outputFiles } = await build({
  entryPoints: ['scripts/training-props.mjs'], bundle: true, globalName: 'studio', write: false,
})
const output = 'public/assets/training/props'
await mkdir(output, { recursive: true })
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage()
  for (const [family, file, weight] of [
    ['Anybody', 'anybody', '100 900'], ['Space Grotesk', 'space-grotesk-latin', '100 700'],
  ]) {
    const data = await readFile('public/assets/fonts/' + file + '.woff2', 'base64')
    await page.evaluate(async ({ family, data, weight }) => {
      const font = new FontFace(family, 'url(data:font/woff2;base64,' + data + ')', { weight })
      document.fonts.add(await font.load())
    }, { family, data, weight })
  }
  await page.addScriptTag({ content: outputFiles[0].text })
  const frames = await page.evaluate(() => window.studio.shoot())
  for (const [name, { size, url }] of Object.entries(frames)) {
    await sharp(Buffer.from(url.split(',')[1], 'base64'))
      .resize(size, size).webp({ quality: 87, effort: 5 }).toFile(output + '/' + name + '.webp')
  }
} finally {
  await browser.close()
}
