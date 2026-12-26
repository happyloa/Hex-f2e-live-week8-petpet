export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter()

  // 平滑捲動只用於頁內錨點，換頁與上一頁直接跳到定位。Nuxt 在掛載前才設定預設的捲動行為。
  nuxtApp.hook('app:mounted', () => {
    const { scrollBehavior } = router.options
    router.options.scrollBehavior = async (to, from, savedPosition) => {
      const position = await scrollBehavior?.(to, from, savedPosition)
      return position && to.path !== from.path ? { ...position, behavior: 'instant' } : position
    }
  })
})
