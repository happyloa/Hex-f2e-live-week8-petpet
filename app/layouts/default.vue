<script setup lang="ts">
const mobileMenuOpen = ref(false)
const route = useRoute()
const main = ref<HTMLElement>()
const { selection } = useBooking()

// 鎖定捲動會移除捲軸，先量寬度，由 main.css 補上相同的內距，畫面才不會左右位移。
watch([mobileMenuOpen, selection], () => {
  const root = document.documentElement
  if (getComputedStyle(root).overflowY === 'hidden') return
  root.style.setProperty('--scrollbar-width', `${window.innerWidth - root.clientWidth}px`)
})

// 換頁後主要內容淡入，對應 XD 原型的 dissolve 0.3 秒。
watch(() => route.path, () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  main.value?.animate({ opacity: [0, 1] }, { duration: 300, easing: 'ease-out' })
})
</script>

<template>
  <div>
    <a v-if="!mobileMenuOpen" href="#main-content" class="skip-link">跳到主要內容</a>
    <SiteHeader v-model:menu-open="mobileMenuOpen" />
    <main id="main-content" ref="main" class="min-h-[calc(100svh-var(--spacing-header))]" :inert="mobileMenuOpen">
      <slot />
    </main>
    <div v-if="!route.meta.hideSiteFooter" :inert="mobileMenuOpen">
      <SiteFooter />
    </div>
    <BookingDialog />
  </div>
</template>
