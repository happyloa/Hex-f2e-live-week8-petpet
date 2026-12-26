<script setup lang="ts">
const metrics = [{ value: '5278', label: '人使用 PETPET' }, { value: '580', label: '人成為寵物保母' }, { value: '10000+', label: '已完成服務' }]
</script>

<template>
  <section id="about" class="stats min-h-[812px] bg-ink bg-cover bg-center text-white tablet:min-h-[584px]">
    <div class="site-container pt-[60px] tablet:pt-20">
      <h2 class="mx-auto max-w-[330px] text-display font-bold tablet:max-w-none">PETPET目前已有</h2>
      <dl v-reveal class="mt-[47px] ml-[26%] grid gap-y-20 tablet:mt-25 tablet:ml-0 tablet:grid-cols-3 tablet:gap-x-gutter desktop:grid-cols-4">
        <div v-for="metric in metrics" :key="metric.label"
          class="flex min-h-[120px] flex-col-reverse justify-end border-l-2 border-white pl-3.5 tablet:min-h-[212px]">
          <dt class="text-label font-medium">{{ metric.label }}</dt>
          <dd class="text-stat font-bold">{{ metric.value }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
@reference '~/assets/css/main.css';

.stats {
  background-image: url('/petpet/index-9.webp');
  background-position: calc(50% - 28px) center;
}

@variant tablet {
  .stats {
    background-size: max(115.5%, 1002px) auto;
    background-position: calc(50% + clamp(70px, 7.1vw, 140px)) calc(50% - 16px);
  }
}
</style>
