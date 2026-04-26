<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">報價</h4>
      <b-button variant="primary" @click="$router.push('/quotes/create')">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="搜尋"></CardHeader>
      <b-row>
        <b-col cols="12" md="6">
          <b-form-group label="關鍵字">
            <b-form-input v-model="filter" />
          </b-form-group>
        </b-col>
        <b-col cols="12" md="6">
          <b-form-group label="分頁">
            <b-pagination
              v-model="currentPage"
              :total-rows="rows"
              :per-page="perPage"
              aria-controls="my-table"
              @change="fetchQuotes"
            ></b-pagination>
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="bg-light border-0">
      <CardHeader title="列表"></CardHeader>
      <b-table
        :sort-by.sync="sortBy"
        :sort-desc.sync="sortDesc"
        :fields="fields"
        :items="filterItems"
        :current-page="currentPage"
        :filter="filter"
        sort-icon-left
        striped
      >
        <template #cell(companyId)="data">
          <span>{{ data.item.companyId ? data.item.company.nameEn : data.item.companyName }}</span>
        </template>
        <template #cell(totalAmount)="data">
          <span>${{ data.value.toFixed(2) }}</span>
        </template>
        <template #cell(status)="data">
          <h5>
            <b-badge :variant="statusBadge[data.value].variant">
              <span>{{ statusBadge[data.value].label }}</span>
            </b-badge>
          </h5>
        </template>
        <template #cell(actions)="data">
          <b-button class="mr-2" variant="dark" size="sm" @click="$router.push(`/quotes/${data.item.id}/view`)">
            <b-icon class="mr-1" icon="eye" />
            <span>查看</span>
          </b-button>
          <b-button class="mr-2" variant="warning" size="sm" @click="$router.push(`/quotes/${data.item.id}/edit`)">
            <b-icon class="mr-1" icon="pencil" />
            <span>修改</span>
          </b-button>
          <b-button variant="info" size="sm" @click="onCopyQuote(data.item.id)">
            <b-icon class="mr-1" icon="files" />
            複制報價
          </b-button>
        </template>
      </b-table>
    </b-card>
  </b-container>
</template>

<script setup>
import { copyQuote, listQuotes } from '@/api/receipt/quote';
import { useApiStore } from '@/store/';
import { computed, onMounted, ref } from 'vue';

const apiStore = useApiStore();

const currentPage = ref(1);
const perPage = ref(10);
const rows = ref(1);

const sortBy = ref('referenceNumber');
const sortDesc = ref(true);

const status = ref();
const filter = ref();

const items = ref([]);
const fields = [
  { key: 'referenceNumber', label: '單號', thStyle: 'width: 20%' },
  { key: 'company.fileNumber', label: '檔案編號', thStyle: 'width: 10%' },
  { key: 'company.serviceNumber', label: '服務編號', thStyle: 'width: 10%' },
  { key: 'companyId', label: '公司', thStyle: 'width: 20%' },
  { key: 'totalAmount', label: '總計', thStyle: 'width: 10%' },
  { key: 'status', label: '狀態', thStyle: 'width: 10%' },
  { key: 'actions', label: '操作', thStyle: 'width: 30%' },
];

const customerOptions = [
  { text: '請選擇客戶', value: null, disabled: true },
  { text: '港信集團', value: 1 },
];

const typeOptions = [
  { text: '請選擇部門', value: null, disabled: true },
  { text: 'CB', value: 'CB' },
  { text: 'CA', value: 'CA' },
  { text: 'CL', value: 'CL' },
];

const statusOptions = [
  { text: '請選擇狀態', value: null, disabled: true },
  { text: '草稿', value: 'draft' },
  { text: '已作廢', value: 'cancelled' },
  { text: '已接受', value: 'confirmed' },
];

const statusBadge = {
  '': { variant: 'secondary', label: '草稿' },
  draft: { variant: 'secondary', label: '草稿' },

  cancelled: { variant: 'danger', label: '已作廢' },
  confirmed: { variant: 'success', label: '已接受' },
  partial_paid: { variant: 'warning', label: '部分付款' },
  paid: { variant: 'primary', label: '已付款' },
};

const filterItems = computed(() => {
  if (status.value) {
    return items.value.filter(item => item.status === status.value);
  } else return items.value;
});

const fetchQuotes = async value => {
  filter.value = '';
  const result = await apiStore.handleApiCall(
    () => listQuotes(value, perPage.value, filter.value),
    '取得報價列表成功',
    '取得報價列表失敗'
  );

  rows.value = result.totalRecordCount;
  items.value = result.records;
};

const onCopyQuote = async id => {
  await apiStore.handleApiCall(() => copyQuote(id), '複制報價成功', '複制報價失敗');
  fetchQuotes();
};

onMounted(fetchQuotes);
</script>
