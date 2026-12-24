// One delegated listener for the whole home page. Only the equipment in
// the current scene moves. Touch and reduced-motion visitors get a still.
export function useEquipmentMotion(root: Ref<HTMLElement | null>) {
  let frame = 0
  let stage: HTMLElement | null = null
  let props: HTMLElement[] = []
  let motion: MediaQueryList
  let x = 0
  let y = 0

  function clear() {
    cancelAnimationFrame(frame)
    frame = 0
    for (const prop of props) {
      prop.style.removeProperty('--sway')
      prop.style.removeProperty('--lift')
      prop.style.removeProperty('--turn')
    }
    stage = null
    props = []
  }

  function paint() {
    frame = 0
    if (!stage) return
    const box = stage.getBoundingClientRect()
    const dx = (x - box.left) / box.width - .5
    const dy = (y - box.top) / box.height - .5
    for (const prop of props) {
      const travel = Number(prop.dataset.travel)
      prop.style.setProperty('--sway', dx * travel + 'px')
      prop.style.setProperty('--lift', dy * travel + 'px')
      prop.style.setProperty('--turn', dx * travel * .32 + 'deg')
    }
  }

  function move(event: PointerEvent) {
    if (!motion.matches || event.pointerType !== 'mouse') return
    const next = (event.target as Element).closest<HTMLElement>('[data-studio]')
    if (next !== stage) {
      clear()
      stage = next
      if (stage) props = Array.from(stage.querySelectorAll<HTMLElement>('[data-travel]'))
    }
    x = event.clientX
    y = event.clientY
    if (stage && !frame) frame = requestAnimationFrame(paint)
  }

  onMounted(() => {
    motion = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')
    motion.addEventListener('change', clear)
    root.value?.addEventListener('pointermove', move, { passive: true })
    root.value?.addEventListener('pointerleave', clear)
  })
  onBeforeUnmount(() => {
    motion?.removeEventListener('change', clear)
    root.value?.removeEventListener('pointermove', move)
    root.value?.removeEventListener('pointerleave', clear)
    clear()
  })
}
