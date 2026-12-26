<script setup lang="ts">
const { isSignedIn, profile } = useMember()
const { reservations } = useBooking()
const route = useRoute()
onMounted(() => { isSignedIn.value = true })
useSeoMeta({
  title: '會員中心',
  description: '查看 PETPET 示範會員資料，並查詢、修改或取消示範預約。',
})

// 取消最後一筆後仍保留區塊，才看得到取消結果。
const showReservations = ref(false)
watchEffect(() => {
  if (reservations.value.length || route.query.tab === 'reservations') showReservations.value = true
})
</script>

<template>
  <div class="site-container grid gap-15 pt-15 pb-12 tablet:pt-[265px] desktop:pt-[153px]">
    <div class="grid gap-15 tablet:grid-cols-2 tablet:gap-gutter">
      <MemberProfile class="desktop:ml-24" />
      <section class="tablet:mt-[87px] desktop:mt-[71px]">
        <h2 class="text-lead font-bold desktop:text-heading">
          Hi, {{ profile.name }}<br>
          喜歡我們提供的服務嗎？<br>
          現在你也可以成為寵物保姆囉<span class="hidden desktop:inline">！</span>
        </h2>
        <!-- XD 僅提供加入入口，「成為寵物保姆」是設計稿外補做的頁面。 -->
        <NuxtLink to="/info/join" class="button button-primary mt-9 w-full text-label desktop:mt-8 desktop:w-[255px]">成為寵物保姆</NuxtLink>
      </section>
    </div>
    <MemberReservations v-if="showReservations" id="reservations" class="scroll-mt-24 desktop:mx-24" />
  </div>
</template>
