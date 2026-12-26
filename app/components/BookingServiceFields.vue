<script setup lang="ts">
import { petTypes, services, type PetId, type ServiceId, type Sitter } from '~/data/petpet'

const props = defineProps<{ sitter: Sitter }>()
const options = computed(() => services.filter(item => item.id !== 'training' || props.sitter.services.includes('training')))
const availablePets = computed(() => petTypes.filter(item => props.sitter.pets.includes(item.id)))
const service = defineModel<ServiceId>('service', { required: true })
const dateStart = defineModel<string>('start', { required: true })
const dateEnd = defineModel<string>('end', { required: true })
const count = defineModel<number>('count', { required: true })
const pet = defineModel<PetId>('pet', { required: true })
const age = defineModel<number>('age', { required: true })

const nights = computed(() => Math.max(0, Math.round((Date.parse(dateEnd.value) - Date.parse(dateStart.value)) / 86400000)) || 0)
watch(dateStart, (start) => {
  if (start && dateEnd.value < start) dateEnd.value = start
})
</script>

<template>
  <div class="text-form">
    <fieldset class="desktop:pt-0.5 desktop:pl-0.5">
      <legend class="sr-only">預約服務</legend>
      <div class="@container grid grid-cols-4 gap-1 tablet:grid-cols-[repeat(4,8rem)] tablet:gap-3">
        <label v-for="item in options" :key="item.id"
          class="relative flex min-h-18 cursor-pointer flex-col items-center justify-center rounded-ui border-3 border-transparent bg-white text-center text-[min(1rem,5.39cqi)] leading-normal text-muted shadow-card transition-colors not-has-[:disabled]:hover:text-ink has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60 has-[:checked]:border-action has-[:checked]:text-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-action tablet:min-h-32 tablet:text-label">
          <input v-model="service" type="radio" name="booking-service" :value="item.id" :disabled="!sitter.services.includes(item.id)" class="peer sr-only">
          <AppIcon :name="item.icon" class="size-6 peer-checked:text-brand tablet:size-12" />
          <!-- 手機每行固定四個字，「寵物行為訓練」折成兩行。 -->
          <span class="w-[4.2em] tablet:mt-1 tablet:w-auto">{{ item.short }}</span>
        </label>
      </div>
    </fieldset>
    <fieldset class="mt-6 tablet:mt-7">
      <legend>選擇日期</legend>
      <div class="mt-1 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 tablet:grid-cols-[14rem_auto_14rem_auto] tablet:justify-start">
        <DatePickerField v-model="dateStart" label="預約開始日期" small />
        <span>至</span>
        <DatePickerField v-model="dateEnd" label="預約結束日期" :min="dateStart" small />
        <span>共 {{ nights }} 晚</span>
      </div>
    </fieldset>
    <div class="mt-5 flex justify-between gap-2 tablet:justify-start tablet:gap-6">
      <label class="grid w-20 gap-1">
        毛孩數量
        <select v-model="count" class="field field-small text-form">
          <option v-for="number in 5" :key="number" :value="number">{{ number }} 隻</option>
        </select>
      </label>
      <label class="grid w-20 shrink-0 gap-1 tablet:w-30">
        您的毛孩是
        <select v-model="pet" class="field field-small text-form">
          <option v-for="item in availablePets" :key="item.id" :value="item.id">{{ item.name }}</option>
        </select>
      </label>
      <label class="grid w-20 gap-1 tablet:ml-2 tablet:w-32">
        年齡
        <select v-model="age" class="field field-small text-form">
          <option v-for="year in 20" :key="year" :value="year">{{ year }} 歲</option>
        </select>
      </label>
    </div>
  </div>
</template>
