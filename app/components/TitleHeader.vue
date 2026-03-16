<script setup>
defineProps({
  subhead: String,
  content: String,
})
</script>

<template>
  <div class="shrink-0">
    <h1 class="head">Viktoria Köhler<span class="caret">_</span></h1>
    <p class="lowercase subhead">{{ subhead }}</p>
    <div v-html="content" />
    <p class="pt-4 pb-2">-</p>
  </div>
</template>
