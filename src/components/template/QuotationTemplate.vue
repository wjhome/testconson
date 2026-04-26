<template>
  <div class="d-flex flex-column justify-content-between" style="padding: 20px 80px">
    <TemplateHeader :type="type" content="header1"></TemplateHeader>
    <TemplateBody title="報價單 QUOTATION" :content="content" style="min-height: 270mm"></TemplateBody>
    <div>
      <p>客戶蓋印及簽署 Customer's stamp and signature:</p>
      <div style="height: 80px"></div>
      <p>_____________________________________________</p>
      <p>我們接受上述報價 We accept the above quotation</p>

      <TemplateFooter class="footer" :type="type"></TemplateFooter>
    </div>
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
  /* 增加打印质量相关的设置 */
  /* -webkit-print-color-adjust: exact;
  print-color-adjust: exact; */
}

body {
  font-family: Arial, sans-serif;
}
</style>
