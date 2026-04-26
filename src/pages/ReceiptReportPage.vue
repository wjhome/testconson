<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">收據報告</h4>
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
          <b-button variant="primary" class="w-100" @click="searchReport">
            <b-icon icon="search" />
            <span class="ml-2">搜尋</span>
          </b-button>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="bg-light border-0">
      <CardHeader title="資料內容"></CardHeader>
      <b-table :items="items" :fields="fields" responsive striped hover>
        <template #cell(day)="data">
          <span>{{ data.value }}</span>
        </template>
        <template #cell(count)="data">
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
import { getReceiptReport } from '@/api/report';
import { showToast, useBvToast } from '@/composables/bvToast';
import { useApiStore } from '@/store/';
import { ref } from 'vue';

const apiStore = useApiStore();
const bvToast = useBvToast();
const startDate = ref();
const endDate = ref();
const items = ref([]);
const fields = [
  { key: 'day', label: '收據日期', thStyle: 'width: 25%' },
  { key: 'count', label: '收據數量', thStyle: 'width: 25%' },
  { key: 'totalAmount', label: '收據總計', thStyle: 'width: 10%' },
];

const searchReport = async () => {
  if (!startDate.value || !endDate.value) {
    showToast(bvToast, '請選擇完整的日期範圍', 'danger');
    return;
  }

  const result = await apiStore.handleApiCall(
    () => getReceiptReport(startDate.value, endDate.value),
    '獲取收據報告成功',
    '獲取收據報告失敗'
  );
  if (result) {
    items.value = result;
  }
};
</script>
