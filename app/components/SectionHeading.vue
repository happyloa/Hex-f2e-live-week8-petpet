<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>()
</script>

<template>
  <div>
    <h2 class="text-heading font-bold">{{ title }}</h2>
    <p v-if="subtitle" class="mt-1 min-h-9 text-label font-medium">{{ subtitle }}</p>
  </div>
</template>
