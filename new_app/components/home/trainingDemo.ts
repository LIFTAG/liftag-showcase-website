import type { InjectionKey } from 'vue'

// The demo lasts one visit to the homepage. Lazy sections can read the latest
// set when they hydrate without loading their code on every stepper click.
function createDemo() {
  const weight = shallowRef(50)
  const reps = shallowRef(8)
  const logged = shallowRef(false)

  watch([weight, reps], () => { logged.value = false }, { flush: 'sync' })

  function reset() {
    weight.value = 50
    reps.value = 8
    logged.value = false
  }

  return { weight, reps, logged, reset }
}

const demoKey: InjectionKey<ReturnType<typeof createDemo>> = Symbol('trainingDemo')

export function provideTrainingDemo() {
  provide(demoKey, createDemo())
}

export function useTrainingDemo() {
  return inject(demoKey, createDemo, true)
}

// Match the initial server HTML even if a visitor logged a different set
// before a below-the-fold section hydrated.
export function useDemoSummary() {
  const demo = useTrainingDemo()
  const mounted = shallowRef(false)
  onMounted(() => { mounted.value = true })
  return {
    ready: mounted,
    weight: computed(() => mounted.value ? demo.weight.value : 50),
    reps: computed(() => mounted.value ? demo.reps.value : 8),
    logged: computed(() => mounted.value && demo.logged.value),
    toggle() {
      if (demo.logged.value) demo.reset()
      else demo.logged.value = true
    },
  }
}
