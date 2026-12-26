<script setup lang="ts">
defineProps<{ small?: boolean }>()
</script>

<template>
  <span class="flex items-center text-brand" :class="{ 'gap-0.5': !small }" role="img" aria-label="5 顆星，滿分 5 顆星">
    <AppIcon v-for="star in 5" :key="star" name="star" class="min-w-0 shrink" :class="{ 'size-5': small }" />
  </span>
</template>
