// A data attribute keeps Vue’s server classes intact when a section is revealed before hydration.
export function useReveal(threshold = 0.12) {
  if (!import.meta.client) return
  onMounted(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-revealed', '')
            io.unobserve(e.target)
          }
        })
      },
      { threshold },
    )
    els.forEach((el) => io.observe(el))
    onBeforeUnmount(() => io.disconnect())
  })
}
