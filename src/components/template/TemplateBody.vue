<template>
  <div>
    <h3 style="text-align: left; margin-bottom: 20px; margin-top: 20px">
      <u>
        {{ title }}
      </u>
    </h3>
    <table class="invoice-table">
      <tbody>
        <tr>
          <td>
            <span
              >公司 Company : <span v-if="content && content.companyId">{{ content.company?.nameZh }}</span>
              <span v-else>
                {{ content.companyName }}
              </span></span
            >
          </td>

          <td>
            <span
              >檔案編號 File Number :
              <span v-if="content && content.companyId">{{ content && content.company?.fileNumber }}</span></span
            >
          </td>
        </tr>
        <tr>
          <td>
            <span
              >聯絡人 Attn :
              <span v-if="content && content.contactId"
                >{{ content.contact?.nameZh }} {{ content.contact?.nameZhTitle }}</span
              >
              <span v-else-if="!content.companyId">
                {{ content.contactName }}
              </span>
              <span v-else> N/A </span></span
            >
          </td>
          <!-- <td>
            <span>檔案編號 File Number :</span>
            <span v-if="content && content.companyId">{{ content && content.company?.fileNumber }}</span>
          </td> -->
          <td>
            <span
              >服務編號 Service Number :
              <span v-if="content && content.companyId">{{ content.company?.serviceNumber }}</span></span
            >
          </td>
        </tr>
        <tr>
          <!-- <td>
            <span
              >開單職員 Issuing Staff : <span>{{ content.issuingStaff }}</span></span
            >
          </td> -->
          <!-- <td>
            <span>服務編號 Service Number :</span>
            <span v-if="content && content.companyId">{{ content.company?.serviceNumber }}</span>
          </td> -->
          <td>
            <span
              >帳單編號 Invoice Number :
              <span>{{ content?.referenceNumber }}</span>
            </span>
          </td>
          <td>
            <span
              >發出日期 Invoice Date : <span>{{ formatDate(content.issueDate) }}</span>
            </span>
          </td>
        </tr>
        <tr>
          <!-- <td>
            <span>帳單日期 Invoice Date :</span>
            <span>{{ formatDate(content.issueDate) }}</span>
          </td> -->
          <!-- <td>
            <span
              >付款貨幣 Payment Currency : <span>{{ content?.currency?.toUpperCase() }}</span></span
            >
          </td> -->
          <td>
            <span
              >備註 Remarks : <span>{{ content.remarks }}</span></span
            >
          </td>
          <td>
            <span
              >有效日期 Due Date : <span>{{ formatDate(content.dueDate) }}</span></span
            >
          </td>
        </tr>
      </tbody>
    </table>

    <table class="invoice-table">
      <thead>
        <tr>
          <th style="background-color: white">&nbsp;</th>
          <th style="background-color: white">商品名稱 Name:</th>
          <th style="background-color: white">商品描述 Description:</th>
          <th style="background-color: white">
            項目總額 <strong>{{ content?.currency?.toUpperCase() }} </strong>
          </th>
        </tr>
      </thead>
      <tbody>
        <template v-if="content && content.lines" v-for="(line, index) in content.lines">
          <tr v-if="line">
            <td rowspan="2" style="vertical-align: top">{{ index + 1 }}</td>
            <td style="vertical-align: top">
              {{ line.label }}
              <!-- <template v-if="line.notes.length > 0">
                <ul v-for="note in line.notes" :key="note.id">
                  <li v-if="note.isHidden">{{ note.title }}: {{ note.content }}</li>
                </ul>
              </template> -->
            </td>
            <td>
              <template v-if="line.notes.length > 0">
                <ul
                  style="list-style: none; margin-left: -40px; margin-top: 5px"
                  v-for="note in line.notes"
                  :key="note.id"
                >
                  <li style="line-height: 8px" v-if="note.isHidden">{{ note.title }}: {{ note.content }}</li>
                </ul>
              </template>
            </td>

            <td rowspan="2" style="text-align: left; vertical-align: top">{{ line.totalAmount }}</td>
          </tr>
          <tr v-if="line" style="text-align: left">
            <template v-if="line.discounts.length > 0">
              <template v-for="discount in line.discounts">
                <td>折扣名稱: {{ discount.label }}</td>
                <td style="text-align: left">折扣金額:{{ discount.totalAmount }}</td>
              </template>
            </template>
          </tr>
        </template>

        <template v-if="content && content.discounts.length > 0">
          <tr v-for="discount in content.discounts" :key="discount.id">
            <td colspan="3">
              <ul>
                <li>折扣Discount: {{ discount.label }}:</li>
              </ul>
            </td>
            <td style="text-align: left">-{{ discount.totalAmount }}</td>
          </tr>
        </template>

        <tr>
          <td colspan="2"></td>
          <td>總金額 Total Amount:</td>
          <td v-if="content">
            <span
              ><strong>{{ content?.currency?.toUpperCase() }} </strong>&nbsp;{{ content.totalAmount }}</span
            >
          </td>
        </tr>
      </tbody>
    </table>

    <table v-if="content && content.notes.length > 0" class="invoice-table">
      <thead>
        <tr>
          <th style="background-color: white">備註 Remarks:</th>
        </tr>
      </thead>

      <tbody v-if="content && content.notes">
        <tr v-for="note in content.notes" :key="note.id">
          <td>{{ note.title }}</td>
          <td>{{ note.content }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
const props = defineProps({
  title: String,
  content: Object,
});

const formatDate = dateTimeString => {
  if (!dateTimeString) return '';
  const date = new Date(dateTimeString);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
</script>

<style scoped>
div {
  background-color: #ffffff;
  /* min-height: 1482pt; */
  min-height: 780pt;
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

span,
li,
td {
  font-size: 14px;
}

.invoice-table {
  min-width: 100%;
  /* border-collapse: collapse; */
  margin-bottom: 10px;
}

.invoice-table span:first-child {
  font-weight: bold;
}

.invoice-table td span {
  display: flex;
}
/* .invoice-table tr {
  page-break-inside: avoid;
} */

.invoice-table thead th {
  /* background-color: #f4f4f4; */
  border: 1px solid #ccc;
  padding: 5px;
  text-align: left;
  font-weight: bold;
}

.invoice-table tbody td {
  border: 1px solid #ccc;
  padding: 5px;
}

/* .invoice-table tbody td ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
} */

.invoice-table tbody td ul li {
  margin-bottom: 2px;
}

/* .invoice-table thead th[colspan='2'] {
  text-align: center;
} */
</style>
