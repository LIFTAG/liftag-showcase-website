import { clubEvent, clubSnapshot, startClub, type ClubEvent } from '~/utils/devClub'

// One in-memory instance per studio page, shared by the model and the demo.
export function useDevClub() {
  const state = shallowRef(startClub())
  const snapshot = computed(() => clubSnapshot(state.value))
  const apply = (action: ClubEvent) => { state.value = clubEvent(state.value, action) }
  return { snapshot, apply }
}

export type DevClub = ReturnType<typeof useDevClub>
