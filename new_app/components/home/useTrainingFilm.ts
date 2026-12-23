import type { createStudio } from '~/lib/training/studio'

const mod = (position: number) => ((position % 4) + 4) % 4
const ease = (t: number) => (1 - Math.cos(t * Math.PI)) / 2

export function useTrainingFilm(weight: Ref<number>) {
  const timeline = useTemplateRef<HTMLElement>('timeline')
  const panel = useTemplateRef<HTMLElement>('panel')
  const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
  const screen = useTemplateRef<HTMLDivElement>('screen')
  const near = useNearViewport(panel, '0px', true)
  const mouse = useSharedMouse().latest
  const scene = shallowRef(0)
  const live = shallowRef(false)
  const paused = shallowRef(true)
  const dragging = shallowRef(false)
  const reduced = shallowRef(false)
  const interactive = shallowRef(false)
  let studio: ReturnType<typeof createStudio> | undefined
  let frame = 0
  let last = 0
  let time = 0
  let elapsed = 0
  let opening = true
  let position = 0
  let destination = 0
  let start = 0
  let travel = 1
  let pointer = -1
  let grip = 0
  let from = 0
  let distance = 0
  let tiltX = 0
  let tiltY = 0
  let load = 0

  function wake() {
    if (!near.value || document.hidden || frame) return
    frame = requestAnimationFrame(tick)
  }

  function tick(now: number) {
    frame = 0
    if (!near.value || document.hidden) {
      last = 0
      return
    }
    const dt = last ? Math.min((now - last) / 1000, .08) : 0
    last = now
    const running = !paused.value && !reduced.value
    if (running && !dragging.value) {
      time += dt
      tiltX += (mouse.mx - tiltX) * (1 - Math.exp(-5 * dt))
      tiltY += (mouse.my - tiltY) * (1 - Math.exp(-5 * dt))
    }
    const targetLoad = Math.tanh((weight.value - 50) / 10) * .28
    load += (targetLoad - load) * (reduced.value ? 1 : 1 - Math.exp(-10 * dt))
    if (travel < 1 && !dragging.value) {
      travel = reduced.value ? 1 : Math.min(1, travel + dt / (.54 + .91 * Math.abs(destination - start)))
      position = start + (destination - start) * ease(travel)
    }
    scene.value = mod(Math.round(position))
    interactive.value = scene.value === 2 && !dragging.value && travel === 1
    const hold = scene.value === 2 ? 8 : 5
    if (running && travel === 1 && !dragging.value) {
      elapsed += dt
      if (elapsed >= hold) go(destination + 1, true)
    }
    timeline.value?.style.setProperty('--played', String(elapsed / hold))
    const entry = opening && time < 1.8 ? Math.sin(Math.PI * time / 1.8) ** 2 : 0
    if (live.value) studio?.draw(position, time, tiltX, tiltY, entry, load)
    if (!dragging.value && (running || travel < 1 || Math.abs(targetLoad - load) > .001)) wake()
    else last = 0
  }

  function pause() {
    paused.value = true
    opening = false
  }

  function go(to: number, automatic = false) {
    if (!automatic) opening = false
    interactive.value = false
    start = position
    destination = to
    elapsed = 0
    travel = 0
    wake()
  }

  function select(index: number) {
    const to = index + 4 * Math.round((position - index) / 4)
    if (travel === 1 && Math.abs(to - position) < .001) return
    go(to)
  }

  function step(direction: number) {
    go(Math.round(position) + direction)
  }

  function play() {
    if (!paused.value) return pause()
    paused.value = false
    wake()
  }

  function down(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest('.logger-glass')) return
    pointer = event.pointerId
    grip = event.clientX
    from = position
    distance = Math.max(140, panel.value!.clientWidth * .38)
    dragging.value = true
    panel.value!.setPointerCapture(pointer)
    opening = false
  }

  function move(event: PointerEvent) {
    if (pointer !== event.pointerId) return
    const delta = (grip - event.clientX) / distance
    position = from + (reduced.value ? Math.round(delta) : delta)
    wake()
  }

  function release(event: PointerEvent) {
    if (pointer !== event.pointerId) return
    pointer = -1
    dragging.value = false
    const delta = (grip - event.clientX) / distance
    const snap = Math.abs(delta) > .14 ? Math.sign(delta) * Math.max(1, Math.round(Math.abs(delta))) : 0
    const tap = Math.abs(event.clientX - grip) < 5
    go(Math.round(from) + (event.type === 'pointercancel' ? 0 : tap ? 1 : snap))
  }

  let observer: ResizeObserver
  let motion: MediaQueryList
  function setMotion() {
    reduced.value = motion.matches
    if (reduced.value) pause()
    wake()
  }
  function resize() {
    if (!canvas.value) return
    studio?.resize(canvas.value.clientWidth, canvas.value.clientHeight)
    wake()
  }
  function lost() {
    live.value = false
  }

  function restored() {
    live.value = true
    resize()
  }

  onMounted(async () => {
    motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    motion.addEventListener('change', setMotion)
    document.addEventListener('visibilitychange', wake)
    reduced.value = motion.matches
    paused.value = reduced.value
    observer = new ResizeObserver(resize)
    observer.observe(canvas.value!)
    watch([near, weight], wake)
    try {
      const [{ createStudio }] = await Promise.all([
        import('~/lib/training/studio'),
        document.fonts.load('700 32px "Space Grotesk"'),
      ])
      if (!canvas.value || !screen.value) return
      studio = createStudio(canvas.value, screen.value)
      if (!studio) return
      canvas.value.addEventListener('webglcontextlost', lost)
      canvas.value.addEventListener('webglcontextrestored', restored)
      resize()
      cancelAnimationFrame(frame)
      live.value = true
      tick(performance.now())
    } catch (error) {
      // The four studio stills and the native logger also work without WebGL.
      console.warn('Using LIFTAG hero stills', error)
      wake()
    }
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange', wake)
    motion.removeEventListener('change', setMotion)
    canvas.value?.removeEventListener('webglcontextlost', lost)
    canvas.value?.removeEventListener('webglcontextrestored', restored)
    observer.disconnect()
    studio?.dispose()
  })

  return { scene, near, live, reduced, dragging, interactive, paused, pause, play, select, step, down, move, release }
}
