<template>
  <b-modal id="support-modal" size="sm" centered :title="title">
    <div>
      {{ message }}
      <br />
      <a :href="supportEmail">{{ supportEmail }}</a>
    </div>
  </b-modal>
</template>

<script setup>
const props = defineProps({
  title: String,
  message: String,
  supportEmail: String,
});
</script>
