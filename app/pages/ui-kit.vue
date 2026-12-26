<script setup lang="ts">
import { iconNames } from '~/components/AppIcon.vue'
import { demoReservationDates } from '~/composables/useBooking'
import { asset, featuredReviews, featuredSitters, sitters } from '~/data/petpet'

const palette = [
  {
    title: '品牌與操作',
    colors: [
      { name: 'brand', value: '#f0ad25', swatch: 'bg-brand', use: '星等和篩選列底色' },
      { name: 'brand-soft', value: '#fff6e3', swatch: 'bg-brand-soft', use: '說明頁的淺色區塊' },
      { name: 'logo', value: '#f8b52e', swatch: 'bg-logo', use: '標誌和手機選單圖示' },
      { name: 'action', value: '#d54100', swatch: 'bg-action', use: '按鈕和鍵盤焦點外框' },
      { name: 'action-hover', value: '#b53700', swatch: 'bg-action-hover', use: '滑鼠移到主要按鈕時' },
      { name: 'action-text', value: '#cc3e00', swatch: 'bg-action-text', use: '內文連結等橘色小字' },
    ],
  },
  {
    title: '文字',
    colors: [
      { name: 'ink', value: '#772400', swatch: 'bg-ink', use: '標題和內文' },
      { name: 'form', value: '#212529', swatch: 'bg-form', use: '表單標籤' },
      { name: 'field-text', value: '#495057', swatch: 'bg-field-text', use: '欄位內的文字' },
      { name: 'muted', value: '#6c757d', swatch: 'bg-muted', use: '提示文字和次要說明' },
      { name: 'date', value: '#847272', swatch: 'bg-date', use: '評論日期' },
    ],
  },
  {
    title: '線條與背景',
    colors: [
      { name: 'field', value: '#ced4da', swatch: 'bg-field', use: '欄位外框' },
      { name: 'line', value: '#dee2e6', swatch: 'bg-line', use: '分隔線和評論外框' },
      { name: 'panel', value: '#fafafa', swatch: 'bg-panel', use: '保姆卡片和預約視窗' },
      { name: 'overlay', value: '#0006', swatch: 'bg-overlay', use: '預約視窗後方的遮罩' },
      { name: 'selection', value: '#ffdb8d', swatch: 'bg-selection', use: '選取文字時的底色' },
      { name: 'scrollbar-thumb', value: '#9a652e', swatch: 'bg-scrollbar-thumb', use: '頁面捲軸' },
    ],
  },
]

const typeScale = [
  { name: 'text-stat', size: '48 / 72', sample: 'text-stat font-bold', use: '首頁統計數字' },
  { name: 'text-display', size: '40 / 60', sample: 'text-display font-bold', use: '頁面主標題' },
  { name: 'text-heading', size: '32 / 48', sample: 'text-heading font-bold', use: '區塊標題' },
  { name: 'text-subheading', size: '28 / 42', sample: 'text-subheading font-bold', use: '次要區塊標題' },
  { name: 'text-lead', size: '24 / 36', sample: 'text-lead font-bold', use: '預約視窗標題' },
  { name: 'text-label', size: '20 / 30', sample: 'text-label font-medium', use: '小標題和副標' },
  { name: 'text-base', size: '16 / 24', sample: 'text-base', use: '內文' },
  { name: 'text-sm', size: '14 / 21', sample: 'text-sm', use: '補充說明' },
]

const resources = [
  { label: 'Material Design Icons', href: 'https://fonts.google.com/icons' },
  { label: 'Noto Sans TC', href: 'https://fonts.google.com/noto/specimen/Noto+Sans+TC' },
  { label: 'Roboto', href: 'https://fonts.google.com/specimen/Roboto' },
  { label: 'Unsplash 圖片集', href: 'https://unsplash.com/collections/19463616/petpet' },
]

const date = ref(demoReservationDates.start)
const email = ref('petpet')
const emailChecked = ref(false)

useSeoMeta({
  title: 'UI Kit',
  description: 'PETPET 網站使用的色票、字型、圖示、共用元件和設計資源。',
})
</script>

<template>
  <header class="border-b border-brand/40 bg-brand-soft py-10 tablet:py-14 desktop:py-16">
    <div class="site-container">
      <h1 class="text-heading font-bold tablet:text-display">UI Kit</h1>
      <p class="mt-2 leading-relaxed tablet:text-label">網站使用的色票、字型、圖示和共用元件。</p>
    </div>
  </header>

  <div class="site-container space-y-12 py-12 desktop:space-y-section desktop:py-section">
    <section aria-labelledby="palette-heading">
      <h2 id="palette-heading" class="text-subheading font-bold desktop:text-heading">色票</h2>
      <div v-for="group in palette" :key="group.title" class="mt-5 desktop:mt-7">
        <h3 class="text-label font-bold">{{ group.title }}</h3>
        <ul class="mt-3 grid grid-cols-2 gap-x-[15px] gap-y-5 tablet:grid-cols-3 desktop:grid-cols-6">
          <li v-for="color in group.colors" :key="color.name">
            <div class="h-16 rounded-ui border border-line" :class="color.swatch" />
            <p class="mt-2 font-latin font-medium">{{ color.name }}</p>
            <p class="font-latin text-sm">{{ color.value }}</p>
            <p class="mt-1 text-sm">{{ color.use }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="type-heading">
      <h2 id="type-heading" class="text-subheading font-bold desktop:text-heading">字型</h2>
      <dl class="mt-5 grid gap-5 tablet:grid-cols-2 tablet:gap-gutter desktop:mt-7">
        <div class="rounded-ui bg-brand-soft p-5">
          <dt class="text-lead font-bold">Noto Sans TC</dt>
          <dd class="mt-1">網站的預設字型，用於標題和內文。</dd>
        </div>
        <div class="rounded-ui bg-brand-soft p-5">
          <dt class="font-latin text-lead font-bold">Roboto</dt>
          <dd class="mt-1">用於表單欄位、Email、日期和頁碼。</dd>
        </div>
      </dl>
      <ul class="mt-5 divide-y divide-line border-y border-line">
        <li v-for="type in typeScale" :key="type.name"
          class="grid items-center gap-x-4 gap-y-1 py-3 tablet:grid-cols-[minmax(0,1fr)_8rem_5.5rem_7rem]">
          <p :class="type.sample">寵物服務 580</p>
          <div class="flex flex-wrap gap-x-4 text-sm tablet:contents">
            <p class="font-latin font-medium">{{ type.name }}</p>
            <p class="font-latin">{{ type.size }} px</p>
            <p>{{ type.use }}</p>
          </div>
        </li>
      </ul>
      <p class="mt-3 text-sm">尺寸為字級 / 行高。</p>
    </section>

    <section aria-labelledby="icons-heading">
      <h2 id="icons-heading" class="text-subheading font-bold desktop:text-heading">標誌與圖示</h2>
      <div class="mt-5 grid gap-8 tablet:grid-cols-2 tablet:gap-gutter desktop:mt-7 desktop:grid-cols-[auto_auto_1fr] desktop:gap-x-12">
        <div>
          <h3 class="text-label font-bold">標誌</h3>
          <SiteLogo class="mt-3 w-fit" />
        </div>
        <div>
          <h3 class="text-label font-bold">社群登入</h3>
          <div class="mt-3 flex gap-3">
            <img :src="asset('facebook.svg')" alt="Facebook" width="40" height="40">
            <img :src="asset('google.svg')" alt="Google" width="40" height="40">
          </div>
        </div>
        <div class="tablet:col-span-2 desktop:col-span-1">
          <h3 class="text-label font-bold">保姆與飼主頭像</h3>
          <div class="mt-3 flex flex-wrap items-center gap-x-8 gap-y-5">
            <div class="flex gap-3">
              <img v-for="sitter in featuredSitters" :key="sitter.id" :src="asset(sitter.avatar!)" :alt="sitter.name"
                loading="lazy" width="100" height="100" class="size-20 rounded-full desktop:size-25">
            </div>
            <div class="grid grid-cols-3 gap-3">
              <img v-for="review in featuredReviews" :key="review.name" :src="asset(review.avatar)" :alt="review.name"
                loading="lazy" width="60" height="60" class="rounded-full">
            </div>
          </div>
        </div>
      </div>
      <h3 class="mt-8 text-label font-bold">圖示</h3>
      <ul class="mt-3 grid grid-cols-4 gap-y-5 rounded-ui bg-brand-soft py-5 text-center tablet:grid-cols-7">
        <li v-for="name in iconNames" :key="name">
          <AppIcon :name="name" class="size-8 text-action" />
          <p class="mt-1 font-latin text-sm">{{ name }}</p>
        </li>
      </ul>
    </section>

    <section aria-labelledby="components-heading">
      <h2 id="components-heading" class="text-subheading font-bold desktop:text-heading">元件</h2>
      <div class="mt-5 grid gap-8 tablet:grid-cols-2 tablet:gap-gutter desktop:mt-7 desktop:grid-cols-3">
        <div>
          <h3 class="text-label font-bold">按鈕</h3>
          <div class="mt-3 flex flex-wrap gap-3">
            <button type="button" class="button button-primary px-5">主要按鈕</button>
            <button type="button" class="button button-outline px-5">外框按鈕</button>
            <button type="button" class="button button-primary px-5 disabled:opacity-60" disabled>停用按鈕</button>
          </div>
          <h3 class="mt-8 text-label font-bold">星等</h3>
          <div class="mt-3 flex items-center gap-5">
            <StarRating />
            <StarRating small />
          </div>
        </div>
        <div>
          <h3 class="text-label font-bold">表單欄位</h3>
          <div class="mt-3 grid gap-5 text-form">
            <label class="grid gap-1">一般欄位
              <input type="text" placeholder="請輸入毛孩姓名" autocomplete="off" class="field">
            </label>
            <div class="grid gap-1">
              <p>日期欄位</p>
              <DatePickerField v-model="date" label="日期欄位" />
            </div>
            <form @submit.prevent="emailChecked = true" @input="emailChecked = false">
              <label for="email-example">錯誤提示</label>
              <div class="mt-1 flex gap-2">
                <input id="email-example" v-model="email" type="email" required autocomplete="off"
                  aria-describedby="email-example-note" class="field flex-1 font-latin">
                <button class="button button-outline">檢查</button>
              </div>
              <p id="email-example-note" class="mt-1 text-sm">按「檢查」會顯示瀏覽器的錯誤提示，網站的表單也用同樣方式。</p>
              <p v-if="emailChecked" class="mt-1 text-sm" role="status">電子信箱格式正確，資料不會送出。</p>
            </form>
          </div>
        </div>
        <div>
          <h3 class="text-label font-bold">保姆卡片</h3>
          <SitterCard :sitter="sitters[0]!" class="mt-3 max-w-64" />
          <p class="mt-3 text-sm">按「預約」會開啟網站的預約視窗。</p>
        </div>
      </div>
    </section>

    <section aria-labelledby="resources-heading">
      <h2 id="resources-heading" class="text-subheading font-bold desktop:text-heading">設計資源</h2>
      <ul class="mt-3 flex flex-wrap gap-x-6 gap-y-3 desktop:mt-5">
        <li v-for="resource in resources" :key="resource.href">
          <a :href="resource.href" class="text-action-text underline underline-offset-2">{{ resource.label }}</a>
        </li>
      </ul>
    </section>
  </div>
</template>
