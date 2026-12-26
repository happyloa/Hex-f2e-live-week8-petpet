<script setup lang="ts">
import { asset, serviceSummary, type Sitter } from '~/data/petpet'
import type { BookingOptions } from '~/composables/useBooking'

const props = defineProps<{ sitter: Sitter; compact?: boolean; booking?: BookingOptions }>()
const { ready, open } = useBooking()

function book(event: MouseEvent) {
  open(props.sitter, props.booking, event.currentTarget)
}
</script>

<template>
  <article class="flex min-h-[297px] flex-col overflow-hidden rounded-ui bg-panel shadow-card" :class="{ 'tablet:min-h-[250px] desktop:min-h-[255px]': compact }">
    <NuxtLink :to="'/sitters/' + sitter.id" class="block" :aria-label="'查看' + sitter.name">
      <img :src="asset(sitter.image)" alt="" loading="lazy" class="h-32 w-full object-cover transition-opacity hover:opacity-90">
    </NuxtLink>
    <div class="flex-1 px-4 pt-2 pb-2 tablet:px-3" :class="{ 'desktop:px-[17px]': !compact }">
      <h3><NuxtLink :to="'/sitters/' + sitter.id" class="hover:underline">{{ sitter.name }}</NuxtLink></h3>
      <StarRating small class="mt-1" />
      <p class="mt-1 text-sm">{{ serviceSummary(sitter) }}</p>
    </div>
    <div class="grid h-control grid-cols-2 bg-white text-center" :class="{ 'tablet:hidden': compact }">
      <NuxtLink :to="'/sitters/' + sitter.id" class="grid place-items-center transition-colors hover:bg-brand/10">聯繫</NuxtLink>
      <button type="button" class="text-action transition-colors hover:bg-action/10 disabled:opacity-60" :disabled="!ready" @click="book">預約</button>
    </div>
  </article>
</template>
