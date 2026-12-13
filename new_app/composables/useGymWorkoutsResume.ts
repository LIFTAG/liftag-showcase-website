import type { MaybeRefOrGetter } from 'vue'
import type { AppTarget } from '~/utils/gymWorkouts'

const STORAGE_KEY = 'liftag:gym-workout'
/** The app keeps a link it was opened with for a day; the page remembers a choice as long. */
const MAX_AGE_MS = 24 * 60 * 60 * 1000

interface Remembered extends AppTarget {
  gym: string
  at: number
}

/**
 * The workout a visitor left for the store with.
 *
 * The app does not yet open this page's links, so a new user comes back here
 * after installing. Remembering what they picked lets the page hand it over in
 * one tap instead of making them find it again. The note lives in this
 * browser only, is written when the visitor taps the store button, and is
 * never sent anywhere.
 */
export function useGymWorkoutsResume(gymId: MaybeRefOrGetter<string>) {
  const pending = shallowRef<AppTarget | null>(null)
  function read(): AppTarget | null {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<Remembered> | null
      if (
        !saved ||
        saved.gym !== toValue(gymId) ||
        (saved.kind !== 'routine' && saved.kind !== 'plan') ||
        typeof saved.id !== 'string' ||
        typeof saved.name !== 'string' ||
        typeof saved.at !== 'number' ||
        Date.now() - saved.at > MAX_AGE_MS
      )
        return null
      return { kind: saved.kind, id: saved.id, name: saved.name }
    } catch {
      // Storage is blocked or holds something else. The page works without the shortcut.
      return null
    }
  }
  onMounted(() => {
    pending.value = read()
  })
  function remember(target: AppTarget) {
    try {
      const note: Remembered = { ...target, gym: toValue(gymId), at: Date.now() }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(note))
    } catch {
      // Private browsing, or storage is full.
    }
  }
  function forget() {
    pending.value = null
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Nothing was stored.
    }
  }
  return { pending: readonly(pending), remember, forget }
}
