<script setup lang="ts">
import type { NuxtError } from '#app'

const { error } = defineProps<{ error: NuxtError }>()
const code = computed(() => error.statusCode || 500)
const isNotFound = computed(() => code.value === 404)
const title = computed(() => isNotFound.value ? '找不到這個頁面' : '頁面暫時無法載入')
const text = computed(() => isNotFound.value
  ? '這個網址對應的頁面可能已搬移。你可以回首頁，或查看目前的寵物服務。'
  : '載入時發生錯誤。你可以回首頁再試一次，或直接瀏覽寵物服務。')

useSeoMeta({ title, description: text })
</script>

<template>
  <NuxtLayout name="default">
    <PageNotice :title="title" :text="text" :code="code">
      <a href="/" class="button button-primary px-6">回到首頁</a>
      <a href="/services" class="button button-outline px-6">瀏覽寵物服務</a>
    </PageNotice>
  </NuxtLayout>
</template>
