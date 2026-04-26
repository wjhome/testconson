<template>
  <b-modal id="alert-modal" size="sm" centered :title="title">
    <div>
      {{ message }}
    </div>
  </b-modal>
</template>

<script setup>
const props = defineProps({
  title: String,
  message: String,
});
</script>
