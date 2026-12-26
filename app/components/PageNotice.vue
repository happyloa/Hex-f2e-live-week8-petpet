<script setup lang="ts">
defineProps<{ title: string; text: string; code?: number }>()
</script>

<template>
  <div class="grid min-h-[inherit] items-center bg-brand-soft py-10 tablet:py-section">
    <div class="site-container grid items-center gap-gutter tablet:grid-cols-2 desktop:gap-section">
      <PetIllustration class="mx-auto h-[247px] w-[180px] rounded-ui tablet:col-start-2 tablet:row-start-1 tablet:h-[380px] tablet:w-full tablet:max-w-[300px] desktop:h-[470px] desktop:max-w-[340px]" />
      <section class="text-center tablet:col-start-1 tablet:row-start-1 tablet:text-left" aria-labelledby="notice-title">
        <p v-if="code" class="mb-2 text-label font-bold tracking-wide text-action">{{ code }}</p>
        <h1 id="notice-title" class="text-heading font-bold desktop:text-display">{{ title }}</h1>
        <p class="mx-auto mt-4 max-w-[32ch] text-label text-balance tablet:mx-0">{{ text }}</p>
        <div class="mt-7 flex flex-wrap justify-center gap-3 tablet:justify-start">
          <slot />
        </div>
      </section>
    </div>
  </div>
</template>
