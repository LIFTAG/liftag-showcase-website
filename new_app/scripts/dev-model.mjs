// Encode the transparent plates from tools/liftag-dev/render-club.py.
// Run node new_app/scripts/dev-model.mjs <external render folder> [--orbit].
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const input = process.argv[2]
if (!input || input.startsWith('--')) throw new Error('Specify the Blender output directory.')
const dir = resolve(input)
const output = fileURLToPath(new URL('../public/images/dev/', import.meta.url))
const plates = { club: 'river-club', plan: 'river-plan', entry: 'club-entry-detail',
  floor: 'club-floor-detail', studio: 'club-studio-detail', desk: 'club-desk-detail' }

async function encode(source, name, quality) {
  const { size, width, height } = await source.webp({ quality, effort: 5, alphaQuality: 87 })
    .toFile(join(output, name + '.webp'))
  console.log(name, width, height, size)
}

if (process.argv.includes('--orbit')) {
  const covers = []
  const names = Array.from({ length: 16 }, (_, i) => join(dir, 'view-' + String(i + 1).padStart(2, '0') + '.png'))
  const { width, height } = await sharp(names[0]).metadata()
  for (const [i, file] of names.entries()) {
    const meta = await sharp(file).metadata()
    if (meta.width !== width || meta.height !== height) throw new Error('Inconsistent camera frames.')
    covers.push({ input: file, left: i % 4 * width, top: Math.floor(i / 4) * height })
  }
  const create = { width: width * 4, height: height * 4, channels: 4, background: '#00000000' }
  await encode(sharp({ create }).composite(covers), 'river-orbit', 65)
} else {
  for (const [view, name] of Object.entries(plates)) {
    await encode(sharp(join(dir, view + '.png')), name, view === 'club' ? 87 : 82)
  }
}
