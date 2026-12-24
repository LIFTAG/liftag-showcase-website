import type { Ref } from 'vue'

// Both the phone and the rack use the same increments and hold gesture.
export function useSetStepper(value: Ref<number>, props: { step: number, min: number, max: number }) {
  const pressed = shallowRef(0)
  let repeated = false
  let timer: ReturnType<typeof setTimeout> | undefined

  function change(direction: number) {
    const next = value.value + direction * props.step
    if (next < props.min || next > props.max) return false
    value.value = next
    return true
  }

  function release() {
    clearTimeout(timer)
    pressed.value = 0
  }

  function repeat() {
    repeated = true
    if (change(pressed.value)) timer = setTimeout(repeat, 110)
    else release()
  }

  // A tap steps once on click, so a scroll that starts here changes nothing.
  // Holding keeps stepping, and its closing click must not add one more.
  const controls = (direction: number) => ({
    pointerdown(event: PointerEvent) {
      if (event.button || !event.isPrimary) return
      release()
      repeated = false
      pressed.value = direction
      timer = setTimeout(repeat, 420)
    },
    pointerup: release,
    pointerleave: release,
    pointercancel: release,
    contextmenu(event: Event) { if (pressed.value) event.preventDefault() },
    click(event: MouseEvent) {
      // Keyboard clicks have no detail and always count.
      if (!repeated || !event.detail) change(direction)
    },
  })

  onMounted(() => window.addEventListener('blur', release))
  onBeforeUnmount(() => {
    release()
    window.removeEventListener('blur', release)
  })
  return { pressed, controls }
}
