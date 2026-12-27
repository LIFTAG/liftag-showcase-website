import type { Ref } from 'vue'

// Both end plates are regular images. A 4 × 4 strip contains the camera
// positions between them. The strip is optional and never delays a request.
const views = 17
const duration = 590
type Connection = { saveData?: boolean, effectiveType?: string }
function shortPath() {
  const net = (navigator as Navigator & { connection?: Connection }).connection
  return Boolean(net?.saveData || net?.effectiveType?.includes('2g') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches)
}

export function useClubCamera(canvas: Ref<HTMLCanvasElement | null>, image: Ref<HTMLImageElement | null>) {
  const overhead = shallowRef(false)
  const moving = shallowRef(false)
  const requested = shallowRef(false)
  const busy = shallowRef(false)
  const failed = shallowRef(false)
  const plate = shallowRef(false)
  let sheet: HTMLImageElement | undefined
  let plan: Promise<boolean> | undefined
  let progress = 0
  let frame = 0
  let rendered = -1
  let last = 0
  let revision = 0

  async function loadPlan() {
    // Decode the actual plate. Creating a second Image for preloading can
    // fetch it twice on connections where there is no reusable cache.
    plate.value = true
    await nextTick()
    const still = image.value
    if (!still) return false
    try {
      await still.decode()
      return true
    } catch {
      plate.value = false
      plan = undefined
      return false
    }
  }

  function preload() {
    if (shortPath()) return
    plan ??= loadPlan()
    if (!sheet) {
      const strip = new Image()
      strip.decoding = 'async'
      strip.fetchPriority = 'low'
      strip.src = '/images/dev/river-orbit.webp'
      sheet = strip
      strip.decode().catch(() => { sheet = undefined })
    }
  }

  function settle() {
    moving.value = false
    overhead.value = requested.value
    progress = overhead.value ? 1 : 0
    last = 0
    frame = 0
  }

  function draw(now: number) {
    const target = requested.value ? 1 : 0
    const direction = target === 1 ? 1 : -1
    const delta = last ? Math.min(75, now - last) : 16
    progress = Math.max(0, Math.min(1, progress + direction * delta / duration))
    last = now
    const eased = progress * progress * (3 - 2 * progress)
    const position = Math.round(eased * views)
    const node = canvas.value
    const context = node?.getContext('2d')
    if (progress === target || !context || !node || !sheet?.naturalWidth) return settle()
    if (position === 0 || position === views) {
      overhead.value = position === views
      moving.value = false
    } else {
      const cell = position - 1
      if (rendered !== cell) {
        const w = sheet.naturalWidth / 4
        const h = sheet.naturalHeight / 4
        if (node.width !== w || node.height !== h) {
          node.width = w
          node.height = h
        }
        context.clearRect(0, 0, w, h)
        context.drawImage(sheet, (cell % 4) * w, Math.floor(cell / 4) * h, w, h, 0, 0, w, h)
        rendered = cell
      }
      moving.value = true
    }
    frame = requestAnimationFrame(draw)
  }

  async function change(toPlan: boolean, immediate: boolean) {
    if (toPlan === requested.value) return
    const ticket = ++revision
    failed.value = false
    requested.value = toPlan
    busy.value = toPlan && !overhead.value
    if (toPlan) {
      if (!immediate) preload()
      const loaded = await (plan ??= loadPlan())
      if (ticket !== revision) return
      if (!loaded) {
        failed.value = true
        requested.value = false
      }
    }
    busy.value = false
    if (immediate || shortPath() || !sheet?.complete || !sheet.naturalWidth) {
      cancelAnimationFrame(frame)
      settle()
    } else if (!frame) {
      frame = requestAnimationFrame(draw)
    }
  }

  onBeforeUnmount(() => {
    revision++
    cancelAnimationFrame(frame)
    sheet = undefined
  })
  return { overhead, moving, requested, plate, busy, failed, preload, change }
}
