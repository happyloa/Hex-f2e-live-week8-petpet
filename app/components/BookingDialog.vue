<script setup lang="ts">
import { demoReservationDates } from '~/composables/useBooking'
import { asset, services, type PetId, type ServiceId, type Sitter } from '~/data/petpet'

const { ready, selection, save, close } = useBooking()
const { isSignedIn } = useMember()
const route = useRoute()
const dialog = ref<HTMLDialogElement>()
// 關閉後保留內容，讓淡出動畫播完。
const sitter = ref<Sitter>()
const step = ref(0)
const bookingFieldsPending = ref(false)
const service = ref<ServiceId>('boarding')
const start = ref(demoReservationDates.start)
const end = ref(demoReservationDates.end)
const count = ref(1)
const pet = ref<PetId>('cat')
const age = ref(1)
const contact = ref({ petName: '', ownerName: '', email: '', phone: '' })
const stepTitle = computed(() => ['預約項目', '預約資料', '付款資訊', '預約成功!'][step.value])
let opener: HTMLElement | null = null
let pressedOnBackdrop = false

onMounted(() => { ready.value = true })

// 瀏覽器上一頁會換掉背後的頁面，預約視窗一併關閉。
watch(() => route.fullPath, close)

watch(selection, async (booking) => {
  if (!booking) {
    if (dialog.value?.open) dialog.value.close()
    opener?.focus()
    return
  }
  opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
  step.value = 0
  sitter.value = booking.sitter
  service.value = booking.service
  start.value = booking.start
  end.value = booking.end
  count.value = 1
  age.value = 1
  pet.value = booking.pet
  contact.value = { petName: '', ownerName: '', email: '', phone: '' }
  await nextTick()
  if (!dialog.value?.open) dialog.value?.showModal()
})

watch(step, async () => {
  await nextTick()
  dialog.value?.querySelector<HTMLElement>('#booking-heading')?.focus()
})

function next() {
  if (step.value === 0 && bookingFieldsPending.value) return
  if (step.value < 2) {
    step.value++
    return
  }
  if (!sitter.value) return
  save({
    sitter: sitter.value.name,
    service: services.find(item => item.id === service.value)?.short ?? '寄宿',
    start: start.value,
    end: end.value,
    count: count.value,
    pet: contact.value.petName,
  })
  contact.value = { petName: '', ownerName: '', email: '', phone: '' }
  step.value = 3
}

// 在視窗與背景之間拖曳後放開也會觸發 click，按下與放開都在背景才關閉。
function trackPress(event: PointerEvent) {
  pressedOnBackdrop = event.target === dialog.value
}

function trackRelease(event: PointerEvent) {
  if (event.target !== dialog.value) pressedOnBackdrop = false
}

function closeFromBackdrop() {
  if (pressedOnBackdrop) close()
}

function goBack() {
  if (step.value === 0) close()
  else step.value--
}

async function goToMember() {
  isSignedIn.value = true
  close()
  await navigateTo('/member?tab=reservations#reservations')
}
</script>

<template>
  <dialog ref="dialog" class="booking-dialog" aria-labelledby="booking-heading" :data-step="step" @cancel.prevent="close"
    @pointerdown="trackPress" @pointerup="trackRelease" @click.self="closeFromBackdrop">
    <div v-if="sitter" class="booking-frame relative mx-auto w-full rounded-ui bg-panel shadow-card">
      <button type="button" class="booking-close absolute top-2 right-2 grid size-8 place-items-center rounded-ui text-muted transition-colors hover:bg-line"
        aria-label="關閉預約" @click="close"><AppIcon name="close" class="size-5" /></button>
      <div v-if="step === 3" class="booking-step grid min-h-[inherit] place-content-center p-6 text-center">
        <AppIcon name="pets" class="mx-auto size-20 text-brand" />
        <h2 id="booking-heading" tabindex="-1" class="mt-3 text-lead font-bold">{{ stepTitle }}</h2>
        <p class="mt-3 text-left tablet:text-center">您可以在會員頁找到您的預約資料並修改或取消預約。</p>
        <button type="button" class="button button-primary mx-auto mt-4 w-full text-label tablet:mt-10 tablet:max-w-[330px] desktop:max-w-[350px]" @click="goToMember">前往會員頁</button>
      </div>
      <form v-else class="booking-form" @submit.prevent="next">
        <BookingProgress :current="step" class="booking-progress" />
        <h2 id="booking-heading" :key="step" tabindex="-1" class="booking-heading booking-step text-lead font-bold desktop:pl-0.5">{{ stepTitle }}</h2>
        <aside class="booking-sitter flex gap-3 tablet:items-center tablet:gap-gutter desktop:block">
          <img :src="asset(sitter.image)" alt="" class="size-[100px] shrink-0 rounded-ui object-cover tablet:h-[151px] tablet:w-[150px] desktop:size-[282px]">
          <div class="min-w-0 desktop:mt-2">
            <p class="flex flex-wrap items-center gap-x-2 text-label font-bold max-tablet:leading-7">{{ sitter.name }} <StarRating /></p>
            <p class="flex items-start gap-[5px] tablet:mt-2 tablet:gap-2 tablet:font-medium">
              <AppIcon name="place" class="text-action" />
              {{ sitter.city }}{{ sitter.districts }}
            </p>
          </div>
        </aside>
        <div :key="step" class="booking-fields booking-step">
          <Suspense v-if="step === 0" @pending="bookingFieldsPending = true" @resolve="bookingFieldsPending = false">
            <LazyBookingServiceFields v-model:service="service" v-model:start="start" v-model:end="end"
              v-model:count="count" v-model:pet="pet" v-model:age="age" :sitter="sitter" />
            <template #fallback>
              <p role="status" class="py-4 text-muted">預約選項載入中…</p>
            </template>
          </Suspense>
          <BookingContactFields v-else-if="step === 1" v-model="contact" />
          <BookingPaymentFields v-else />
        </div>
        <div class="booking-actions">
          <button type="button" class="text-action-text hover:underline" :class="{ 'tablet:hidden': step === 0 }" @click="goBack">返回</button>
          <button class="button button-primary text-label disabled:opacity-60" :disabled="step === 0 && bookingFieldsPending">下一步</button>
        </div>
      </form>
    </div>
  </dialog>
</template>

<style scoped>
@reference '~/assets/css/main.css';

.booking-dialog {
  position: fixed;
  inset: var(--spacing-header) auto 0 0;
  /* 頁面捲軸在淡出時就會回來。寬度含捲軸，視窗自己的捲軸也一直保留，才不會跟著位移。 */
  width: 100vw;
  height: calc(100% - var(--spacing-header));
  max-width: none;
  max-height: none;
  margin: 0;
  padding: min(40px, 5dvh) 15px 16px;
  color: var(--color-ink);
  background: transparent;
  overflow-y: scroll;
  opacity: 0;
}
.booking-dialog, .booking-dialog::backdrop {
  transition: opacity 300ms ease-out, display 300ms allow-discrete, overlay 300ms allow-discrete;
}
.booking-dialog[open] { opacity: 1; }
.booking-dialog::backdrop { background: linear-gradient(transparent var(--spacing-header), var(--color-overlay) var(--spacing-header)); opacity: 0; }
.booking-dialog[open]::backdrop { opacity: 1; }
@starting-style {
  .booking-dialog[open], .booking-dialog[open]::backdrop { opacity: 0; }
}

.booking-frame { min-height: min(670px, calc(95dvh - var(--spacing-header) - 16px)); }
.booking-form {
  display: grid;
  min-height: inherit;
  grid-template: 'progress' 'heading' 'sitter' 'fields' 1fr 'actions' / minmax(0, 1fr);
  padding: 19px 24px;
}
.booking-heading { grid-area: heading; margin-top: 12px; }
.booking-progress { grid-area: progress; }
.booking-sitter { grid-area: sitter; margin-top: 12px; }
.booking-fields { grid-area: fields; margin-top: 24px; }
.booking-actions { display: grid; grid-area: actions; gap: 12px; margin-top: 11px; }
.booking-step { animation: step-enter 300ms ease-out; }

@media (width < 48rem) {
  /* 手機版進度條在最上方，關閉鈕移到標題列右側，避免壓到「付款資訊」。 */
  .booking-dialog:not([data-step='3']) .booking-close { top: 62px; }
}

@variant tablet {
  .booking-dialog { padding-top: min(61px, 7.5dvh); }
  .booking-frame { max-width: 690px; min-height: min(839px, calc(92.5dvh - var(--spacing-header) - 16px)); }
  .booking-form {
    grid-template: 'heading' 'sitter' 'fields' 1fr 'progress' 'actions' / minmax(0, 1fr);
    padding: 60px 60px 48px;
  }
  .booking-heading { margin-top: 0; }
  .booking-progress { margin-top: 24px; }
  .booking-sitter { margin-top: 24px; }
  .booking-fields { margin-top: 20px; }
  .booking-actions { grid-auto-flow: column; justify-content: end; align-items: center; gap: 30px; margin-top: 36px; }
  .booking-actions .button { width: 270px; }
}

@media (48rem <= width < 64rem) {
  .booking-dialog[data-step='2'] .booking-sitter { display: none; }
  .booking-dialog[data-step='2'] .booking-fields { margin-top: 36px; }
}

@variant desktop {
  .booking-frame { max-width: 920px; min-height: 580px; }
  .booking-form {
    grid-template: 'heading sitter' 'fields sitter' 1fr 'progress sitter' / minmax(0, 1fr) 284px;
    column-gap: 28px;
    padding: 60px 28px 48px 30px;
  }
  .booking-sitter { margin-top: 0; }
  .booking-fields { margin-top: 30px; }
  .booking-progress { align-self: end; margin-bottom: 8px; }
  .booking-actions { grid-area: sitter; grid-auto-flow: row; align-self: end; justify-content: stretch; justify-items: center; gap: 16px; margin-top: 0; }
  .booking-actions .button { width: 100%; }
}

@keyframes step-enter {
  from { opacity: 0; }
}
</style>
