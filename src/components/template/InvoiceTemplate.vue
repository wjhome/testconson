<template>
  <div class="d-flex flex-column justify-content-between" style="padding: 20px 80px">
    <TemplateHeader :type="type" content="header1"></TemplateHeader>
    <TemplateBody title="帳單 INVOICE" :content="content" style="min-height: 300mm"></TemplateBody>
    <TemplateFooter class="footer" :type="type"></TemplateFooter>
  </div>
</template>

<script setup>
import TemplateBody from './TemplateBody.vue';
import TemplateFooter from './TemplateFooter.vue';
import TemplateHeader from './TemplateHeader.vue';

const props = defineProps({
  type: {
    type: String,
    default: 'defaultType',
  },
  content: {
    type: Object,
    required: true,
  },
});
</script>

<style scoped>
@page {
  /* size: 210mm 297mm;
  margin: 20mm; */
}
</style>
