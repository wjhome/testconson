<template>
  <div class="d-flex justify-content-between align-items-center w-100">
    <h5 class="mb-2">{{ title }}</h5>
    <slot></slot>
  </div>
</template>

<script setup>
const props = defineProps({
  title: String,
});
</script>
