<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">帳單報告</h4>
      <h5>
        <b-badge variant="info" v-if="currentDataType"> 當前顯示: {{ currentDataType }} </b-badge>
      </h5>
    </div>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="資料範圍"></CardHeader>
      <b-row class="flex align-items-center">
        <b-col>
          <b-form-group label="開始日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              v-model="startDate"
            />
          </b-form-group>
        </b-col>
        <b-col>
          <b-form-group label="結束日期">
            <b-form-datepicker
              :date-format-options="{ year: 'numeric', month: 'short', day: 'numeric' }"
              reset-button
              v-model="endDate"
            />
          </b-form-group>
        </b-col>
        <b-col v-if="isAdmin">
          <b-form-group label="數據類型">
            <b-form-select v-model="selectedDataType" :options="dataTypeOptions"></b-form-select>
          </b-form-group>
        </b-col>
        <b-col class="mt-3">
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
        <template #cell(date)="data">
          <span>{{ `${data.value.year}-${String(data.value.month).padStart(2, '0')}` }}</span>
        </template>
        <template #cell(count)="data">
          <span>{{ data.value }}張</span>
        </template>
        <template #cell(totalAmount)="data">
          <span>${{ data.value.toLocaleString() }}</span>
        </template>
        <template #cell(paidAmount)="data">
          <span>${{ data.value.toLocaleString() }}</span>
        </template>
        <template #cell(remainAmount)="data">
          <span>${{ data.value.toLocaleString() }}</span>
        </template>
      </b-table>
      <div class="text-center p-3" v-if="items.length === 0">沒有找到符合條件的數據</div>
    </b-card>
  </b-container>
</template>

<script setup>
import { getInvoiceReport } from '@/api/report';
import { showToast, useBvToast } from '@/composables/bvToast';
import { useApiStore, userLogin } from '@/store/';
import { storeToRefs } from 'pinia';
import { computed, ref } from 'vue';

const apiStore = useApiStore();
const bvToast = useBvToast();
const user = userLogin();
const { staff } = storeToRefs(user);
const startDate = ref();
const endDate = ref();
const items = ref([]);
const allData = ref({});
const currentDataType = ref('');

const isAdmin = computed(() => {
  return staff.value?.role?.isAdmin || false;
});

const userDepartmentType = computed(() => {
  return staff.value?.role?.departmentType || '';
});

const dataTypeOptions = ref([
  { value: 'CA', text: 'CA' },
  { value: 'CB', text: 'CB' },
  { value: 'CL', text: 'CL' },
]);

const selectedDataType = ref('CB');

const fields = [
  { key: 'date', label: '帳單年月', thStyle: 'width: 20%' },
  { key: 'count', label: '帳單數量', thStyle: 'width: 15%' },
  { key: 'totalAmount', label: '帳單總計', thStyle: 'width: 15%' },
  { key: 'paidAmount', label: '已支付金額', thStyle: 'width: 20%' },
  { key: 'remainAmount', label: '剩餘金額', thStyle: 'width: 20%' },
];

const searchReport = async () => {
  if (!startDate.value || !endDate.value) {
    showToast(bvToast, '請選擇完整的日期範圍', 'danger');
    return;
  }
  const result = await apiStore.handleApiCall(
    () => getInvoiceReport(startDate.value, endDate.value),
    '獲取帳單報告成功',
    '獲取帳單報告失敗'
  );

  if (result) {
    allData.value = result;

    let dataTypeToShow = '';
    if (isAdmin.value) {
      dataTypeToShow = selectedDataType.value;
    } else {
      dataTypeToShow = userDepartmentType.value.toUpperCase();
    }

    currentDataType.value = dataTypeToShow;

    if (allData.value[dataTypeToShow]) {
      items.value = allData.value[dataTypeToShow].map(item => ({
        ...item,
        date: {
          year: item.year,
          month: item.month,
        },
      }));
    } else {
      items.value = [];
    }
  } else {
    items.value = [];
    allData.value = {};
    currentDataType.value = '';
  }
};
</script>
