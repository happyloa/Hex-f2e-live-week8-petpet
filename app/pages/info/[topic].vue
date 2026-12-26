<script setup lang="ts">
interface Topic {
  title: string
  text: string
  action: { to: string; label: string }
  more: { to: string; label: string }
}

const home = { to: '/', label: '回到首頁' }

// XD 只有這些頁面的入口，沒有畫板。說明示範網站的實際情況，並帶到可以使用的功能。
const topics: Record<string, Topic> = {
  app: {
    title: '專屬 APP 下載',
    text: '示範網站沒有推出 APP。用手機瀏覽器就能搜尋保姆，並試用預約流程。',
    action: { to: '/services', label: '瀏覽寵物服務' },
    more: home,
  },
  history: {
    title: '歷史預約',
    text: '示範網站不會保存過往的預約。在這個分頁建立的預約，可以到「預約查詢」查看、修改或取消。',
    action: { to: '/member?tab=reservations#reservations', label: '前往預約查詢' },
    more: { to: '/services', label: '瀏覽寵物服務' },
  },
  password: {
    title: '忘記密碼',
    text: '示範登入不會核對密碼，也不會寄送重設信。在登入頁填寫測試信箱和任意密碼就能登入。',
    action: { to: '/login', label: '回到登入' },
    more: home,
  },
  register: {
    title: '註冊',
    text: '示範網站不需要註冊。在登入頁填寫測試信箱和任意密碼，就能進入會員中心。',
    action: { to: '/login', label: '前往登入' },
    more: home,
  },
  taxi: {
    title: '加入寵物計程車',
    text: '示範網站沒有開放寵物計程車的申請。想照顧毛孩，可以先了解寵物保姆。',
    action: { to: '/info/join', label: '成為寵物保姆' },
    more: home,
  },
  'sitter-account': {
    title: '切換保姆帳號',
    text: '示範網站只有飼主的會員中心，沒有保姆帳號。想照顧毛孩，可以先了解寵物保姆。',
    action: { to: '/info/join', label: '成為寵物保姆' },
    more: { to: '/member', label: '回到會員資料' },
  },
}

const route = useRoute()
const topic = computed(() => {
  const name = String(route.params.topic)
  return Object.hasOwn(topics, name) ? topics[name] : undefined
})
if (!topic.value) throw createError({ statusCode: 404, statusMessage: '找不到這個頁面' })
useSeoMeta({ title: () => topic.value?.title, description: () => topic.value?.text })
</script>

<template>
  <PageNotice v-if="topic" :title="topic.title" :text="topic.text">
    <NuxtLink :to="topic.action.to" class="button button-primary px-6">{{ topic.action.label }}</NuxtLink>
    <NuxtLink :to="topic.more.to" class="button button-outline px-6">{{ topic.more.label }}</NuxtLink>
  </PageNotice>
</template>
