import type { createStudio } from '~/lib/training/studio'

const mod = (position: number) => ((position % 4) + 4) % 4
// Build speed early and spend the last part of the move braking. A scrub
// already has momentum at release, so it only needs the braking part.
const ease = (t: number) => 1 - (1 - t) ** 3 * (1 + 3 * t)
const brake = (t: number) => 1 - (1 - t) ** 3

export function useTrainingFilm(weight: Ref<number>, reps: Ref<number>, stickerUrl: string) {
  const timeline = useTemplateRef<HTMLElement>('timeline')
  const panel = useTemplateRef<HTMLElement>('panel')
  const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
  const screen = useTemplateRef<HTMLDivElement>('screen')
  const near = useNearViewport(panel, '0px', true)
  const mouse = useSharedMouse().latest
  const scene = shallowRef(0)
  const live = shallowRef(false)
  // Opening the logger holds the scene while its own instruction can play.
  // The visitor's explicit pause stops both.
  const hold = shallowRef<'demo' | 'pause' | null>('pause')
  const paused = computed(() => hold.value !== null)
  const dragging = shallowRef(false)
  const reduced = shallowRef(false)
  const interactive = shallowRef(false)
  let studio: ReturnType<typeof createStudio> | undefined
  let frame = 0
  let last = 0
  let time = 0
  let elapsed = 0
  let opening = true
  let entry = 0
  const visible = shallowRef(true)
  const inView = computed(() => near.value && visible.value)
  const instructionActive = computed(() => interactive.value && inView.value && !dragging.value)
  const instructionAuto = computed(() => !reduced.value && hold.value !== 'pause')
  let position = 0
  let destination = 0
  let start = 0
  let travel = 1
  let duration = 1
  let curve = ease
  let pointer = -1
  let onGlass = false
  let grip = 0
  let from = 0
  let distance = 0
  let tiltX = 0
  let tiltY = 0
  let load = 0

  function wake() {
    if (!inView.value || frame) return
    frame = requestAnimationFrame(tick)
  }

  function tick(now: number) {
    frame = 0
    if (!inView.value) {
      last = 0
      return
    }
    // Keep scene changes and the phone controls on the same clock as the
    // text, even when WebGL drops frames. Only cap the autoplay clock so
    // that a stalled frame can't skip a chapter before it can be read.
    const dt = last ? Math.max(0, (now - last) / 1000) : 0
    const playbackDt = Math.min(dt, .08)
    last = now
    const running = !paused.value && !reduced.value
    if (running && !dragging.value) time += playbackDt
    // Pausing the timeline keeps the current pose, but the visitor can
    // still look around it. Stop drawing once the pointer motion settles.
    let tilting = false
    if (reduced.value) tiltX = tiltY = 0
    else if (!dragging.value && live.value) {
      const follow = 1 - Math.exp(-9 * dt)
      tiltX += (mouse.mx - tiltX) * follow
      tiltY += (mouse.my - tiltY) * follow
      tilting = Math.max(Math.abs(mouse.mx - tiltX), Math.abs(mouse.my - tiltY)) > .001
    }
    const targetLoad = Math.tanh((weight.value - 50) / 10) * .28
    load += (targetLoad - load) * (reduced.value ? 1 : 1 - Math.exp(-10 * dt))
    if (travel < 1 && !dragging.value) {
      travel = reduced.value ? 1 : Math.min(1, travel + dt / duration)
      position = start + (destination - start) * curve(travel)
    }
    // A direct jump to the demo passes through Scan. Keep the two requested
    // headings legible instead of flashing the intervening one for a frame.
    if (!dragging.value && travel < 1 && Math.abs(destination - start) > 1.5) {
      if (Math.abs(position - destination) < .82) scene.value = mod(destination)
    } else {
      scene.value = mod(Math.round(position))
    }
    interactive.value = scene.value === 2 && !dragging.value && travel === 1
    const dwell = scene.value === 2 ? 8 : 4.3
    if (running && travel === 1 && !dragging.value) {
      elapsed += playbackDt
      if (elapsed >= dwell) go(destination + 1, 'auto')
    }
    if (running) timeline.value?.style.setProperty('--played', String(elapsed / dwell))
    if (opening) entry = time < 1.8 && !reduced.value ? Math.sin(Math.PI * time / 1.8) ** 2 : 0
    else if (!dragging.value) entry *= reduced.value ? 0 : Math.exp(-7 * dt)
    if (live.value) studio?.draw(position, time, tiltX, tiltY, entry, load, weight.value, reps.value)
    if (!dragging.value && (running || tilting || travel < 1 || Math.abs(targetLoad - load) > .001)) wake()
    else last = 0
  }

  function pause() {
    hold.value ??= 'demo'
  }

  function go(to: number, source: 'click' | 'auto' | 'drag' = 'click') {
    opening = false
    const gap = Math.abs(to - position)
    curve = source === 'drag' ? brake : ease
    duration = source === 'auto' ? 1.65 : source === 'drag' ? .13 + .65 * gap : .5 + .57 * gap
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
    hold.value = paused.value ? null : 'pause'
    wake()
  }

  function down(event: PointerEvent) {
    const target = event.target as Element
    if (!event.isPrimary || event.button !== 0 || target.closest('button')) return
    onGlass = !!target.closest('.logger-glass')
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
    const tap = !onGlass && Math.abs(event.clientX - grip) < 5
    const target = Math.round(from) + (event.type !== 'pointerup' ? 0 : tap ? 1 : snap)
    go(target, tap ? 'click' : 'drag')
  }

  let observer: ResizeObserver
  let motion: MediaQueryList
  let stopMouse: () => void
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
  function visibilityChanged() {
    visible.value = !document.hidden && !document.documentElement.hasAttribute('data-liftag-nav-open')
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
    document.addEventListener('visibilitychange', visibilityChanged)
    window.addEventListener('liftag:nav-open-change', visibilityChanged)
    stopMouse = onMouseEvent(() => {
      if (live.value && paused.value && !reduced.value && !dragging.value) wake()
    })
    visibilityChanged()
    reduced.value = motion.matches
    hold.value = reduced.value ? 'pause' : null
    observer = new ResizeObserver(resize)
    observer.observe(canvas.value!)
    watch(inView, active => {
      last = 0
      if (active) wake()
    })
    watch([weight, reps], wake)
    try {
      const sticker = new Image()
      sticker.src = stickerUrl
      const [{ createStudio }] = await Promise.all([
        import('~/lib/training/studio'),
        sticker.decode(),
        document.fonts.load('700 32px "Space Grotesk"'),
      ])
      if (!canvas.value || !screen.value) return
      studio = createStudio(canvas.value, screen.value, sticker)
      if (!studio) return wake()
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
    stopMouse()
    document.removeEventListener('visibilitychange', visibilityChanged)
    window.removeEventListener('liftag:nav-open-change', visibilityChanged)
    motion.removeEventListener('change', setMotion)
    canvas.value?.removeEventListener('webglcontextlost', lost)
    canvas.value?.removeEventListener('webglcontextrestored', restored)
    observer.disconnect()
    studio?.dispose()
  })

  return { scene, live, reduced, dragging, interactive, instructionActive, instructionAuto, paused, pause, play, select, step, down, move, release }
}
