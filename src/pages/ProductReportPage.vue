<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">商品報告</h4>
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
        <template #cell(name)="data">
          <span> {{ data.item.productName }} - {{ data.item.productVariantName }}</span>
        </template>
        <template #cell(count)="data">
          <span>{{ data.value }}項</span>
        </template>
        <template #cell(totalAmount)="data">
          <span>${{ data.value }}</span>
        </template>
      </b-table>
    </b-card>
  </b-container>
</template>

<script setup>
import { getProductReport } from '@/api/report';
import { showToast, useBvToast } from '@/composables/bvToast';
import { useApiStore } from '@/store/';
import { ref } from 'vue';

const apiStore = useApiStore();
const bvToast = useBvToast();
const startDate = ref();
const endDate = ref();
const items = ref([]);
const fields = [
  { key: 'name', label: '商品名稱', thStyle: 'width: 25%' },
  { key: 'count', label: '商品數量', thStyle: 'width: 25%' },
  { key: 'totalAmount', label: '商品總計', thStyle: 'width: 10%' },
];

const searchReport = async () => {
  if (!startDate.value || !endDate.value) {
    showToast(bvToast, '請選擇完整的日期範圍', 'danger');
    return;
  }

  const result = await apiStore.handleApiCall(
    () => getProductReport(startDate.value, endDate.value),
    '獲取商品報告成功',
    '獲取商品報告失敗'
  );
  if (result) {
    items.value = result;
  }
};
</script>
