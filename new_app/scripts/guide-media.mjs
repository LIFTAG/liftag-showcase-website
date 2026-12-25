#!/usr/bin/env node
/**
 * Copies catalog photos into `public/assets/` for the machine-name pages,
 * workout plans and tools, so those pages serve small, cacheable images from
 * our own domain. Rerun after adding a machine or an exercise:
 *
 *   node --experimental-strip-types scripts/guide-media.mjs [--force]
 */
import { access, mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { TRAINING_EXERCISES } from '../content/training/exercises.ts'
import { MACHINE_GUIDE } from '../utils/machineGuide.ts'

const CATALOG = 'https://liftag-media-prod-997916278530-eu-central-1.s3.eu-central-1.amazonaws.com/catalog'
const PUBLIC = fileURLToPath(new URL('../public/assets/', import.meta.url))
const force = process.argv.includes('--force')

const machinePhoto = slug => `machine-templates/${slug}/images/${slug}_1.webp`
const exercisePhoto = slug => `exercise-templates/${slug}/images/${slug}_1.webp`

/**
 * Catalog photos that would mislead someone matching a machine to its name:
 * the abductor and adductor photos are swapped, and the other three show a
 * less common variant (or a machine without its telltale pad).
 */
const MACHINE_PHOTO_OVERRIDES = {
  'hip-abductor-machine': machinePhoto('hip-adductor-machine'),
  'hip-adductor-machine': machinePhoto('hip-abductor-machine'),
  'lat-pulldown-machine': exercisePhoto('lat-pulldown'),
  'seated-calf-machine': exercisePhoto('seated-calf-raise'),
  'seated-leg-curl-machine': exercisePhoto('machine-seated-leg-curl'),
}

const jobs = [
  ...MACHINE_GUIDE.map(machine => ({
    source: MACHINE_PHOTO_OVERRIDES[machine.slug] ?? machinePhoto(machine.slug),
    folder: 'gym-machines',
    slug: machine.slug,
    widths: [480, 960],
  })),
  ...Object.keys(TRAINING_EXERCISES).map(slug => ({
    source: exercisePhoto(slug),
    folder: 'exercises',
    slug,
    widths: [320],
  })),
]

const exists = path => access(path).then(() => true, () => false)

for (const job of jobs) {
  const folder = join(PUBLIC, job.folder)
  const targets = job.widths.map(width => ({ width, path: join(folder, `${job.slug}-${width}.webp`) }))
  if (!force && (await Promise.all(targets.map(target => exists(target.path)))).every(Boolean)) continue
  await mkdir(folder, { recursive: true })
  const response = await fetch(`${CATALOG}/${job.source}`)
  if (!response.ok) throw new Error(`${job.slug}: ${response.status} for ${job.source}`)
  const input = Buffer.from(await response.arrayBuffer())
  for (const { width, path } of targets) {
    // Every frame becomes 16:9 so grids and tables never shift.
    const output = await sharp(input)
      .resize(width, Math.round(width * 9 / 16), { fit: 'cover' })
      .webp({ quality: 74, effort: 6 })
      .toBuffer()
    await writeFile(path, output)
  }
  console.log(job.folder, job.slug)
}
