<template>
  <div class="d-flex flex-column justify-content-between">
    <TemplateHeader :type="type" content="header1" style="max-height: 100mm"></TemplateHeader>
    <div class="receipt-body" style="min-height: 350mm">
      <h3 style="text-align: center; margin-bottom: 20px">
        <u> 正式收據OFFICIAL RECEIPT2 </u>
      </h3>
      <table>
        <tbody>
          <tr>
            <td>
              <span>收據號碼 Receipt Number :</span>
              <span>{{ content?.referenceNumber }}</span>
            </td>
            <td>
              <span>日期 Date :</span>
              <span>{{ formatDate(content?.issueDate) }}</span>
            </td>
          </tr>
          <tr>
            <td>
              <span>檔案編號 File Number :</span>
              <span>{{ content?.invoice?.company?.fileNumber }}</span>
            </td>
            <td>
              <span>服務編號 Service Number :</span>
              <span>{{ content?.invoice?.company?.serviceNumber }}</span>
            </td>
          </tr>
          <tr>
            <td>
              <span>公司 Company :</span>
              <span>{{ content?.invoice?.company?.nameEn }}</span>
            </td>
          </tr>
        </tbody>
      </table>
      <br />
      <h6><i>繳交以下項目 Being Payment for :</i></h6>

      <table class="invoice-table">
        <thead>
          <tr>
            <th style="background-color: #fff">帳單號碼 Invoice Number</th>
            <th colspan="2" style="background-color: #fff; text-align: left">項目 Item</th>
            <th style="background-color: #fff">帳單金額 Invoice Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span>{{ content?.invoice?.referenceNumber }}</span>
            </td>
            <td colspan="2">
              <div v-for="line in content?.invoice?.lines">
                <div>{{ line.label }}</div>
              </div>
            </td>
            <td>
              <span>
                {{ content?.currency?.toUpperCase() + content?.invoice?.totalAmount }}
              </span>
            </td>
          </tr>

          <tr>
            <td></td>
            <td colspan="2">
              <span>付款金額 Payment Amount :</span>
            </td>
            <td>
              <span>{{ content?.currency?.toUpperCase() + content.totalAmount }}</span>
            </td>
          </tr>
          <tr>
            <td></td>
            <td colspan="2">
              <span>帳單餘額 Remaining Balance :</span>
            </td>
            <td>
              <span>{{ content?.currency?.toUpperCase() + content.invoice?.remainAmount }}</span>
            </td>
          </tr>
        </tbody>
      </table>

      <table>
        <tbody>
          <tr>
            <td>
              <span>付款方式 Payment Method :</span>
              <span>
                <u>{{ content.method }}</u>
              </span>
            </td>
          </tr>
          <tr>
            <td>
              <span>付款詳細 Payment Details :</span>
              <span
                ><u>{{ content.detail }}</u></span
              >
            </td>
          </tr>
          <tr>
            <td>
              <span>備註 Remark :</span>
              <span>
                <u>{{ content.remarks }}</u>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <TemplateFooter class="footer" :type="type" isReceipt></TemplateFooter>
  </div>
</template>

<script setup>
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

const formatDate = dateTimeString => {
  if (!dateTimeString) return '';
  const date = new Date(dateTimeString);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
</script>

<style scoped>
@page {
  size: 210mm 297mm;
  margin: 20mm;
}

.receipt-body {
  background-color: #ffffff;
  min-height: 482pt;
  min-width: 100%;
  font-family: Arial, sans-serif;
  color: #333;
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  font-size: 24px;
  margin-bottom: 10px;
  color: #007bff;
}

.invoice-table {
  min-width: 100%;
  border-collapse: collapse;
  margin-bottom: 10px;
}
.invoice-table tr {
  page-break-inside: avoid;
}

.invoice-table thead th {
  background-color: #f4f4f4;
  border: 1px solid #ccc;
  padding: 5px;
  text-align: left;
  font-weight: bold;
}

.invoice-table tbody td {
  border: 1px solid #ccc;
  padding: 5px;
}

.invoice-table tbody td ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.invoice-table tbody td ul li {
  margin-bottom: 2px;
}

.invoice-table thead th[colspan='2'] {
  text-align: center;
}
</style>
