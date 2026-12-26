<script setup lang="ts">
import type { BookingOptions } from '~/composables/useBooking'
import { featuredSitters, type Sitter } from '~/data/petpet'

const props = withDefaults(defineProps<{
  title: string
  subtitle?: string
  allServices?: boolean
  sitters?: Sitter[]
  booking?: BookingOptions
}>(), { sitters: () => featuredSitters })

const swipeDistance = 40
const offset = ref(0)
// 設計稿初始畫面只有右箭頭，開始輪播後才顯示左箭頭。
const moved = ref(false)
const nextButton = ref<HTMLButtonElement>()
const cards = computed(() => [...props.sitters.slice(offset.value), ...props.sitters.slice(0, offset.value)])
let swipeStart: number | undefined
let swiped = false

watch(() => props.sitters, () => {
  offset.value = 0
  moved.value = false
})

async function move(step: 1 | -1) {
  // 手機版卡片直向排列，不需要輪播。
  if (!nextButton.value?.offsetParent) return
  const focused = document.activeElement
  offset.value = (offset.value + step + cards.value.length) % cards.value.length
  moved.value = true
  // 卡片搬動位置時瀏覽器會取消焦點，重新排列後還原。
  await nextTick()
  if (focused instanceof HTMLElement) focused.focus({ preventScroll: true })
}

function startSwipe(event: PointerEvent) {
  swipeStart = event.isPrimary && event.button === 0 ? event.clientX : undefined
}

function trackSwipe(event: PointerEvent) {
  if (swipeStart === undefined || Math.abs(event.clientX - swipeStart) < swipeDistance) return
  // 超過門檻後鎖定指標，在輪播外放開也收得到 pointerup。
  if (event.currentTarget instanceof Element) event.currentTarget.setPointerCapture(event.pointerId)
}

function endSwipe(event: PointerEvent) {
  if (swipeStart === undefined) return
  const distance = event.clientX - swipeStart
  swipeStart = undefined
  if (Math.abs(distance) < swipeDistance) return
  // 只忽略這次放開產生的 click，之後的點擊與 Enter 照常。
  swiped = true
  setTimeout(() => { swiped = false })
  move(distance < 0 ? 1 : -1)
}

function ignoreClickAfterSwipe(event: MouseEvent) {
  if (!swiped) return
  event.preventDefault()
  event.stopPropagation()
}
</script>

<template>
  <section v-if="cards.length" id="featured" class="site-container scroll-mt-24" :aria-label="title">
    <SectionHeading :title="title" :subtitle="subtitle" />
    <div class="relative mt-3" @keydown.left.exact.prevent="move(-1)" @keydown.right.exact.prevent="move(1)">
      <TransitionGroup tag="div" name="sitter" class="relative grid gap-3 tablet:touch-pan-y tablet:grid-cols-3 tablet:gap-gutter tablet:select-none"
        @pointerdown="startSwipe" @pointermove="trackSwipe" @pointerup="endSwipe" @pointerleave="swipeStart = undefined" @pointercancel="swipeStart = undefined"
        @dragstart.prevent @click.capture="ignoreClickAfterSwipe">
        <SitterFeaturedCard v-for="sitter in cards" v-reveal :key="sitter.id" :sitter="sitter" :booking="booking" :all-services="allServices" />
      </TransitionGroup>
      <template v-if="cards.length > 1">
        <button v-if="moved" type="button" aria-label="上一位熱門保姆" class="carousel-button -left-6 rotate-90" @click="move(-1)">
          <AppIcon name="arrow" class="block size-12" />
        </button>
        <button ref="nextButton" type="button" aria-label="下一位熱門保姆" class="carousel-button -right-6 -rotate-90" @click="move(1)">
          <AppIcon name="arrow" class="block size-12" />
        </button>
      </template>
    </div>
  </section>
</template>

<style scoped>
@reference '~/assets/css/main.css';

.carousel-button {
  /* 平板卡片較窄，箭頭放在照片高度才不會蓋住服務文字。 */
  @apply absolute top-15 hidden -translate-y-1/2 rounded-full text-ink transition-colors hover:text-action tablet:block desktop:top-1/2;
}
.sitter-move { transition: transform 300ms ease-out; }
</style>
