<script setup lang="ts">
import type { Reservation } from '~/composables/useBooking'

const { reservations, cancel } = useBooking()
const section = ref<HTMLElement>()
const message = ref('')
const editing = ref('')
const start = ref('')
const end = ref('')
watch(start, (value) => {
  if (end.value < value) end.value = value
})

// 操作後原本的按鈕會消失，要替焦點找新的位置。版面變動會中斷 WebKit 的平滑捲動，因此等畫面更新後直接跳到定位。
async function moveFocus(selector: string) {
  await nextTick()
  const target = section.value?.querySelector<HTMLElement>(selector)
  target?.focus({ preventScroll: true })
  target?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
}

function finish(result = '') {
  editing.value = ''
  message.value = result
  moveFocus('h2')
}

function edit(reservation: Reservation) {
  message.value = ''
  editing.value = reservation.id
  start.value = reservation.start
  end.value = reservation.end
  moveFocus('form input')
}

function save(reservation: Reservation) {
  reservation.start = start.value
  reservation.end = end.value
  finish(`已更新「${reservation.sitter}」的預約日期。`)
}

function cancelReservation(reservation: Reservation) {
  cancel(reservation.id)
  finish(`已取消「${reservation.sitter}」的預約。`)
}
</script>

<template>
  <section ref="section" class="w-full max-w-xl">
    <h2 tabindex="-1" class="scroll-mt-24 text-heading font-bold">預約查詢</h2>
    <p role="status" :class="{ 'mt-4': message }">{{ message }}</p>
    <div v-if="!reservations.length" class="mt-8 rounded-ui bg-panel p-6">
      <p>目前沒有預約。選好保姆並完成預約後，就能在這裡修改日期或取消。</p>
      <NuxtLink to="/services" class="button button-outline mt-4 px-6">瀏覽寵物服務</NuxtLink>
    </div>
    <ul v-else class="mt-8 grid gap-4">
      <li v-for="reservation in reservations" :key="reservation.id" class="rounded-ui border border-line p-5">
        <h3 class="text-label font-bold">{{ reservation.sitter }}・{{ reservation.service }}</h3>
        <p class="mt-2">{{ reservation.pet }}（{{ reservation.count }} 隻）</p>
        <form v-if="editing === reservation.id" class="mt-3 grid max-w-sm gap-3 [&_input]:scroll-my-24" @submit.prevent="save(reservation)">
          <div class="grid gap-1">開始日期<DatePickerField v-model="start" label="開始日期" /></div>
          <div class="grid gap-1">結束日期<DatePickerField v-model="end" label="結束日期" :min="start" /></div>
          <div class="grid grid-cols-2 gap-4">
            <button type="button" class="button button-outline" @click="finish()">返回</button>
            <button class="button button-primary">儲存日期</button>
          </div>
        </form>
        <template v-else>
          <p>{{ reservation.start }} 至 {{ reservation.end }}</p>
          <div class="mt-2 -mb-2 flex gap-5 text-action-text *:min-h-11">
            <button type="button" class="hover:underline" @click="edit(reservation)">修改日期</button>
            <button type="button" class="hover:underline" @click="cancelReservation(reservation)">取消預約</button>
          </div>
        </template>
      </li>
    </ul>
  </section>
</template>
