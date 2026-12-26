<script setup lang="ts">
useHead({
  title: '寵物服務，盡在 PETPET',
  titleTemplate: '%s',
  link: [{ rel: 'preload', as: 'image', href: '/petpet/hero.webp', fetchpriority: 'high' }],
})
</script>

<template>
  <HomeHero />
  <div class="grid gap-section pt-15 pb-15 desktop:py-section">
    <FeaturedSitters title="本月熱門保姆" subtitle="即時瞭解您的需求，安排最適合毛孩的寵物保姆！" />
    <ServiceTiles />
    <PetpetStats />
    <BookingGuide />
  </div>
</template>
