// The prerendered page can be readable well before the client has attached
// listeners. Enable JS-only controls when their own component is mounted.
export function useDevReady() {
  const ready = shallowRef(false)
  onMounted(() => { ready.value = true })
  return ready
}
