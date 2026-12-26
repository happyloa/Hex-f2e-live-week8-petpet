<script setup lang="ts">
defineProps<{ current: number }>()
const steps = ['預約項目', '預約資料', '付款資訊']
</script>

<template>
  <ol class="flex justify-between border-t-2 border-action/70 px-3 font-light text-black tablet:px-[63px] desktop:px-15">
    <li v-for="(step, index) in steps" :key="step" :aria-current="index === current ? 'step' : undefined"
      class="relative pt-[3px] before:absolute before:-top-[5px] before:left-1/2 before:size-2 before:-translate-x-1/2 before:rounded-full before:bg-action aria-[current=step]:font-medium tablet:pt-[7px]">
      {{ step }}
    </li>
  </ol>
</template>
