<script lang="ts">
/**
 * The control last pressed anywhere on the page.
 *
 * A dialog returns focus to whatever had it, but Safari does not focus a button that is
 * tapped or clicked. A sheet returns focus itself, to the control whose press opened it:
 * a click is what every way of pressing a control has in common.
 *
 * The module keeps it, not each sheet. A sheet's own listener would start with its mount,
 * and a press can land between the page's controls coming alive and that moment. This one
 * is in place as soon as the page's code has loaded.
 */
let pressed: HTMLElement | null = null
if (import.meta.client) {
  document.addEventListener(
    'click',
    (event) => {
      pressed = event.target instanceof Element ? event.target.closest<HTMLElement>('button, a[href]') : null
    },
    { capture: true },
  )
}
</script>
<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import { discoveryCopy } from '~/utils/discoveryCopy'
/**
 * A modal that rises from the bottom edge on a phone and sits centred on a
 * larger screen. It is a native dialog, so focus stays inside it, Escape and
 * the system back gesture close it, and the page behind is inert.
 *
 * The dialog element is always in the page; its content is rendered while the
 * sheet is open and kept until it has finished sliding away.
 */
const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ label: string; locale: DiscoveryLocale }>()
/** Longest exit transition below, plus a frame. */
const EXIT_MS = 480
/** A drag this far down closes the sheet; anything shorter springs back. */
const DISMISS_PX = 90
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const scroller = useTemplateRef<HTMLElement>('scroller')
const rendered = shallowRef(false)
let pageOverflow: string | null = null
let exitTimer: ReturnType<typeof setTimeout> | undefined
/** The control that opened this sheet, to hand focus back to. */
let opener: HTMLElement | null = null

function releasePage() {
  if (pageOverflow === null) return
  document.body.style.overflow = pageOverflow
  pageOverflow = null
}
async function show() {
  clearTimeout(exitTimer)
  rendered.value = true
  await nextTick()
  const element = dialog.value
  if (!element || !open.value || element.open) return
  opener = pressed
  pageOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  element.showModal()
}
/** Runs for every way a dialog closes, including ones the browser starts. */
function onClosed() {
  open.value = false
  releasePage()
  if (opener?.isConnected) opener.focus({ preventScroll: true })
  opener = null
  exitTimer = setTimeout(() => {
    if (!open.value) rendered.value = false
  }, EXIT_MS)
}
watch(open, (value) => {
  if (value) void show()
  else if (dialog.value?.open) dialog.value.close()
})
onMounted(() => {
  if (open.value) void show()
})
onBeforeUnmount(() => {
  clearTimeout(exitTimer)
  if (dialog.value?.open) dialog.value.close()
  releasePage()
})
function onBackdrop(event: MouseEvent) {
  // The dialog has no padding, so only a click on its backdrop targets the dialog itself.
  if (event.target === dialog.value) open.value = false
}

let dragStart: number | null = null
function onGrab(event: PointerEvent) {
  if (!dialog.value) return
  dragStart = event.clientY
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  dialog.value.style.transition = 'none'
}
function onDrag(event: PointerEvent) {
  if (dragStart === null || !dialog.value) return
  dialog.value.style.transform = `translateY(${Math.max(0, event.clientY - dragStart)}px)`
}
function onRelease(event: PointerEvent) {
  if (dragStart === null || !dialog.value) return
  const distance = event.clientY - dragStart
  dragStart = null
  // Clearing the inline styles and closing in one task lets the exit start from where the finger left it.
  dialog.value.style.transition = ''
  dialog.value.style.transform = ''
  if (event.type === 'pointerup' && distance > DISMISS_PX) open.value = false
}
defineExpose({
  /** Bring the content back to its start, for when the sheet moves on to another item. */
  scrollToTop: () => scroller.value?.scrollTo({ top: 0 }),
})
</script>
<template>
  <dialog
    ref="dialog"
    class="gw-sheet"
    :aria-label="label"
    @cancel.prevent="open = false"
    @close="onClosed"
    @click="onBackdrop"
  >
    <template v-if="rendered">
      <div
        class="gw-sheet__grab"
        aria-hidden="true"
        @pointerdown="onGrab"
        @pointermove="onDrag"
        @pointerup="onRelease"
        @pointercancel="onRelease"
      />
      <div class="gw-sheet__top">
        <!-- Focus starts on the heading, not on the close button: reading begins at the top,
             and Safari would otherwise ring the button on every tap that opens a sheet. -->
        <div class="gw-sheet__lead" tabindex="-1" autofocus><slot name="top" /></div>
        <button
          type="button"
          class="gw-sheet__close"
          :aria-label="discoveryCopy(props.locale).close"
          @click="open = false"
        >
          <GymWorkoutsIcon name="close" :size="16" :stroke="2.4" />
        </button>
      </div>
      <div ref="scroller" class="gw-sheet__scroll" :class="{ 'has-foot': $slots.foot }"><slot /></div>
      <div v-if="$slots.foot" class="gw-sheet__foot"><slot name="foot" /></div>
    </template>
  </dialog>
</template>
<style scoped>
.gw-sheet {
  position: fixed;
  inset: auto 0 0;
  flex-direction: column;
  overflow: hidden;
  width: 100%;
  max-width: none;
  max-height: calc(100dvh - var(--liftag-safe-top) - 20px);
  margin: 0;
  padding: 0;
  border: 1px solid var(--gw-line-2);
  border-bottom: 0;
  border-radius: 28px 28px 0 0;
  background: #0d0d0d;
  color: var(--gw-text);
  box-shadow: 0 -30px 80px rgba(0, 0, 0, 0.8);
  transform: translateY(104%);
  transition:
    transform 0.46s var(--gw-ease),
    opacity 0.3s,
    overlay 0.46s allow-discrete,
    display 0.46s allow-discrete;
}
.gw-sheet[open] {
  display: flex;
  transform: none;
}
.gw-sheet::backdrop {
  background: rgba(0, 0, 0, 0);
  transition:
    background-color 0.3s,
    overlay 0.3s allow-discrete,
    display 0.3s allow-discrete;
}
.gw-sheet[open]::backdrop {
  background: rgba(0, 0, 0, 0.62);
}
@starting-style {
  .gw-sheet[open] {
    transform: translateY(104%);
  }
  .gw-sheet[open]::backdrop {
    background: rgba(0, 0, 0, 0);
  }
}
/* The handle is a real one: drag it down to close. */
.gw-sheet__grab {
  display: grid;
  place-items: center;
  flex: none;
  height: 24px;
  cursor: grab;
  touch-action: none;
}
.gw-sheet__grab::before {
  content: '';
  width: 40px;
  height: 4px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.22);
}
.gw-sheet__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: none;
  gap: 12px;
  padding: 0 20px 10px;
}
.gw-sheet__lead {
  min-width: 0;
}
.gw-sheet__lead:focus-visible {
  outline: none;
}
.gw-sheet__close {
  display: grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  cursor: pointer;
}
.gw-sheet__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0 20px calc(20px + var(--liftag-safe-bottom));
  scrollbar-width: none;
}
.gw-sheet__scroll.has-foot {
  padding-bottom: 12px;
}
.gw-sheet__scroll::-webkit-scrollbar {
  display: none;
}
.gw-sheet__foot {
  position: relative;
  flex: none;
  padding: 10px 20px calc(16px + var(--liftag-safe-bottom));
  background: #0d0d0d;
}
/* Content fades out under the pinned controls instead of being cut by them. */
.gw-sheet__foot::before {
  content: '';
  position: absolute;
  inset: -22px 0 100%;
  background: linear-gradient(180deg, rgba(13, 13, 13, 0), #0d0d0d);
  pointer-events: none;
}
@media (hover: hover) {
  .gw-sheet__close:hover {
    background: rgba(255, 255, 255, 0.14);
  }
}
@media (min-width: 768px) {
  .gw-sheet {
    inset: 0;
    width: min(520px, calc(100% - 48px));
    max-height: min(760px, calc(100dvh - 48px));
    margin: auto;
    border-bottom: 1px solid var(--gw-line-2);
    border-radius: 28px;
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.8);
    opacity: 0;
    transform: translateY(18px) scale(0.985);
  }
  .gw-sheet[open] {
    opacity: 1;
  }
  @starting-style {
    .gw-sheet[open] {
      opacity: 0;
      transform: translateY(18px) scale(0.985);
    }
  }
  .gw-sheet__grab {
    height: 18px;
    pointer-events: none;
  }
  .gw-sheet__grab::before {
    display: none;
  }
  .gw-sheet__top,
  .gw-sheet__scroll,
  .gw-sheet__foot {
    padding-inline: 28px;
  }
  .gw-sheet__scroll:not(.has-foot) {
    padding-bottom: 28px;
  }
  .gw-sheet__foot {
    padding-bottom: 24px;
  }
}
</style>
