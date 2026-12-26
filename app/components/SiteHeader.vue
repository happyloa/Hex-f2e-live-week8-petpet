<script setup lang="ts">
const route = useRoute()
const menuOpen = defineModel<boolean>('menuOpen', { required: true })
const { isSignedIn, profile, signOut } = useMember()
const mobileMenu = ref<HTMLButtonElement>()
const memberMenu = ref<HTMLDetailsElement>()
let tabletViewport: MediaQueryList | undefined

function syncMobileMenu(event: MediaQueryListEvent) {
  if (event.matches) menuOpen.value = false
}

function closeMemberMenu(event: PointerEvent) {
  if (memberMenu.value?.open && !memberMenu.value.contains(event.target as Node)) memberMenu.value.open = false
}

// 在 document 監聽，因為 WebKit 點按鈕後焦點不在頁首內。
function closeOnEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
}

onMounted(() => {
  tabletViewport = window.matchMedia('(min-width: 48rem)')
  tabletViewport.addEventListener('change', syncMobileMenu)
  document.addEventListener('pointerdown', closeMemberMenu)
  document.addEventListener('keydown', closeOnEscape)
})

onUnmounted(() => {
  tabletViewport?.removeEventListener('change', syncMobileMenu)
  document.removeEventListener('pointerdown', closeMemberMenu)
  document.removeEventListener('keydown', closeOnEscape)
})

watch(() => route.fullPath, () => {
  menuOpen.value = false
  if (memberMenu.value) memberMenu.value.open = false
})

function closeMenu() {
  if (menuOpen.value) {
    menuOpen.value = false
    mobileMenu.value?.focus()
  } else if (memberMenu.value?.open) {
    memberMenu.value.open = false
    memberMenu.value.querySelector('summary')?.focus()
  }
}
</script>

<template>
  <header class="sticky top-0 z-20 h-header bg-white">
    <div class="site-container flex h-full items-center justify-center tablet:justify-between">
      <SiteLogo />
      <nav class="hidden items-center gap-10 tablet:flex" aria-label="主選單">
        <NuxtLink to="/services" class="transition-colors hover:text-action">預約服務</NuxtLink>
        <NuxtLink to="/info/join" active-class="text-action-text" class="transition-colors hover:text-action">成為寵物保姆</NuxtLink>
        <NuxtLink v-if="!isSignedIn" to="/login" class="transition-colors hover:text-action">登入</NuxtLink>
        <details v-else ref="memberMenu" class="group relative">
          <summary class="flex cursor-pointer list-none items-center [&::-webkit-details-marker]:hidden">
            Hi, {{ profile.name }}
            <AppIcon name="down" class="group-open:rotate-180" />
          </summary>
          <div class="absolute top-11 -right-[39px] z-30 w-48 rounded-b-ui border border-black/13 bg-white pt-[7px] pb-2 desktop:right-0 *:block *:px-[19px] *:py-1 *:hover:bg-panel">
            <NuxtLink to="/member" :class="{ 'bg-panel': route.path === '/member' && !route.query.tab }">會員資料</NuxtLink>
            <NuxtLink to="/member?tab=reservations#reservations" :class="{ 'bg-panel': route.query.tab === 'reservations' }">預約查詢</NuxtLink>
            <!-- XD 未提供歷史預約畫板。 -->
            <NuxtLink to="/info/history">歷史預約</NuxtLink>
            <!-- XD 僅提供切換保姆帳號入口，連結至說明頁面。 -->
            <NuxtLink to="/info/sitter-account" class="mt-[5px] border-t border-black/13 pt-2 text-action">切換保姆帳號</NuxtLink>
            <button type="button" class="w-full text-left" @click="signOut">登出</button>
          </div>
        </details>
      </nav>
      <button ref="mobileMenu" type="button" class="absolute right-[15px] text-logo tablet:hidden"
        :aria-label="menuOpen ? '關閉選單' : '開啟選單'" aria-controls="mobile-navigation" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
        <AppIcon :name="menuOpen ? 'close' : 'menu'" class="block size-12" />
      </button>
    </div>
    <Transition name="menu">
      <nav v-if="menuOpen" id="mobile-navigation" aria-label="手機選單" class="mobile-navigation tablet:hidden" @click.self="closeMenu">
        <NuxtLink to="/services" @click="menuOpen = false">預約服務</NuxtLink>
        <NuxtLink to="/info/join" active-class="text-action-text" @click="menuOpen = false">成為寵物保姆</NuxtLink>
        <NuxtLink :to="isSignedIn ? '/member' : '/login'" @click="menuOpen = false">{{ isSignedIn ? '會員資料' : '登入' }}</NuxtLink>
        <template v-if="isSignedIn">
          <NuxtLink to="/member?tab=reservations#reservations" @click="menuOpen = false">預約查詢</NuxtLink>
          <button type="button" class="text-action" @click="signOut">登出</button>
        </template>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
@reference '~/assets/css/main.css';

.mobile-navigation {
  @apply absolute top-full left-0 grid h-[calc(100dvh-var(--spacing-header))] w-full auto-rows-min overflow-y-auto bg-white text-center;

  > * { @apply border-b border-line pt-3.5 pb-2.75 text-label font-medium; }
}

/* 選單從頁首下緣往下展開。 */
.menu-enter-active, .menu-leave-active { transition: clip-path 300ms ease-out; }
.menu-enter-from, .menu-leave-to { clip-path: inset(0 0 100%); }
.menu-enter-to, .menu-leave-from { clip-path: inset(0); }
</style>
