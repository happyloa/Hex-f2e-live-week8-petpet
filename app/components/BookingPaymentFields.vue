<script setup lang="ts">
const fields = [
  {
    label: '信用卡帳號',
    placeholder: 'Xxxx-xxxx-xxxx-xxxx',
    maxlength: 19,
    pattern: '4242[ \\-]?4242[ \\-]?4242[ \\-]?4242',
    title: '請使用示範卡號 4242 4242 4242 4242',
  },
  {
    label: '有效日期',
    placeholder: '(MM/YY)',
    maxlength: 5,
    pattern: '(0[1-9]|1[0-2])/?[0-9]{2}',
    title: '請輸入兩位數月份與年份，例如 1230',
  },
  {
    label: '安全碼',
    placeholder: '***',
    maxlength: 3,
    pattern: '123',
    title: '請使用示範安全碼 123',
  },
]
</script>

<template>
  <div class="grid gap-5 text-form tablet:max-w-[330px] desktop:max-w-[350px]">
    <label v-for="{ label, ...attributes } in fields" :key="label" class="grid gap-1">
      {{ label }}
      <input v-bind="attributes" inputmode="numeric" autocomplete="off" aria-describedby="demo-payment-note"
        class="field field-small px-[11px] font-latin">
    </label>
    <p id="demo-payment-note" class="text-sm text-muted">
      示範付款可直接繼續。若要練習輸入，請使用 4242 4242 4242 4242 和安全碼 123。
    </p>
  </div>
</template>
