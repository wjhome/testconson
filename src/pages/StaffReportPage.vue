<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">員工報告</h4>
    </div>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="資料範圍"></CardHeader>
      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="開始日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              v-model="startDate"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="結束日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              v-model="endDate"
            />
          </b-form-group>
        </b-col>
        <b-col cols="12">
          <b-button variant="primary" class="w-100">
            <b-icon icon="search" />
            <span class="ml-2">搜尋</span>
          </b-button>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="bg-light border-0">
      <CardHeader title="資料內容"></CardHeader>
      <b-table :items="items" :fields="fields" responsive striped hover>
        <template #cell(name)="data">
          <span>{{ data.value }}</span>
        </template>
        <template #cell(quantity)="data">
          <span>{{ data.value }}張</span>
        </template>
        <template #cell(totalAmount)="data">
          <span>${{ data.value }}</span>
        </template>
      </b-table>
    </b-card>
  </b-container>
</template>

<script setup>
import { ref } from 'vue';

const items = ref([
  { name: '陳大文', quantity: 5, totalAmount: 150.0 },
  { name: '李小華', quantity: 3, totalAmount: 90.0 },
  { name: '張三', quantity: 8, totalAmount: 240.0 },
]);
const fields = [
  { key: 'name', label: '員工名稱', thStyle: 'width: 25%' },
  { key: 'quantity', label: '訂單數量', thStyle: 'width: 25%' },
  { key: 'totalAmount', label: '訂單金額', thStyle: 'width: 10%' },
];
</script>
