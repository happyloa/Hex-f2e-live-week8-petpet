<script setup lang="ts">
import type { BookingOptions } from '~/composables/useBooking'
import { asset, serviceSummary, type Sitter } from '~/data/petpet'

defineProps<{ sitter: Sitter; allServices?: boolean; booking?: BookingOptions }>()
const { ready, open } = useBooking()
</script>

<template>
  <article class="flex min-h-[422px] flex-col items-center overflow-hidden rounded-ui bg-white text-center shadow-card">
    <NuxtLink :to="'/sitters/' + sitter.id" :aria-label="'查看 ' + sitter.name + ' 的資料'" class="block w-full">
      <img :src="asset(sitter.image)" alt="" class="h-[120px] w-full border-[5px] border-white object-cover" loading="lazy" :class="{ 'object-[center_25%]': sitter.id === 'eric' }">
    </NuxtLink>
    <img v-if="sitter.avatar" :src="asset(sitter.avatar)" alt="" width="100" height="100" loading="lazy" class="relative -mt-[50px] rounded-full border border-white">
    <h3 class="mt-1 text-label font-medium"><NuxtLink :to="'/sitters/' + sitter.id" class="hover:underline">{{ sitter.name }}</NuxtLink></h3>
    <p class="mt-1 px-1">{{ sitter.id === 'yvonne' && !allServices ? '美容、寵物行為訓練' : serviceSummary(sitter, true) }}</p>
    <button type="button" class="button button-primary mt-3 w-[166px] tablet:w-40 disabled:opacity-60" :disabled="!ready" @click="open(sitter, booking, $event.currentTarget)">預約</button>
    <dl class="mt-6 flex justify-center gap-[52px] pb-7 tablet:gap-6 desktop:gap-[59px]">
      <div class="min-w-20 desktop:min-w-17">
        <dt>獲得評價</dt>
        <dd class="mt-3 flex items-center justify-center gap-1"><strong class="text-subheading">{{ sitter.reviews ?? 0 }}</strong> <span class="text-sm">則</span></dd>
      </div>
      <div>
        <dt>已完成訂單</dt>
        <dd class="mt-3 flex items-center justify-center gap-1"><strong class="text-subheading">{{ sitter.orders ?? 0 }}</strong> <span class="text-sm">件</span></dd>
      </div>
    </dl>
  </article>
</template>
