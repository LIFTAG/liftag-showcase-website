// Below-the-fold controls are visible in SSR before their click handlers load.
export function useControlsReady() {
  const ready = shallowRef(false)
  onMounted(() => { ready.value = true })
  return ready
}
