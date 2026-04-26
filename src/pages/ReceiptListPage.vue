<template>
  <b-container fluid class="py-4">
    <div
      class="mb-4 d-flex justify-content-between align-items-center w-100 p-2"
      style="background-color: rgba(0, 255, 123, 0.1); border-radius: 4px"
    >
      <h4 class="mb-0">收據</h4>
      <b-button
        variant="primary"
        @click="
          $router.push(
            $route.query.invoiceId ? `/receipts/create?invoiceId=${$route.query.invoiceId}` : '/receipts/create'
          )
        "
      >
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>
    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="搜尋"></CardHeader>
      <b-row>
        <b-col cols="12">
          <b-form-group label="關鍵字">
            <b-form-input v-model="filter" />
          </b-form-group>
        </b-col>
      </b-row>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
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

        <template #cell(createdAt)="data">
          <span>{{ new Date(data.value).toLocaleString() }}</span>
        </template>
        <template #cell(updatedAt)="data">
          <span>{{ new Date(data.value).toLocaleString() }}</span>
        </template>

        <template #cell(actions)="data">
          <!-- 查看 -->
          <b-button
            :id="`view-btn-${data.item.id}`"
            class="mr-2"
            variant="dark"
            size="sm"
            @click="$router.push(`/receipts/${data.item.id}/view`)"
          >
            <b-icon icon="eye" />
          </b-button>
          <b-tooltip
            :target="`view-btn-${data.item.id}`"
            triggers="hover focus"
            placement="top"
            variant="muted"
            boundary="viewport"
          >
            查看
          </b-tooltip>

          <!-- 修改 -->
          <b-button
            :id="`edit-btn-${data.item.id}`"
            v-if="data.item.status !== 'cancelled'"
            class="mr-2"
            variant="warning"
            size="sm"
            @click="$router.push(`/receipts/${data.item.id}/edit`)"
          >
            <b-icon icon="pencil" />
          </b-button>
          <b-tooltip
            v-if="data.item.status !== 'cancelled'"
            :target="`edit-btn-${data.item.id}`"
            triggers="hover focus"
            placement="top"
            variant="muted"
            boundary="viewport"
          >
            修改
          </b-tooltip>

          <!-- 取消 -->
          <b-button
            :id="`cancel-btn-${data.item.id}`"
            v-if="data.item.status !== 'cancelled'"
            variant="danger"
            size="sm"
            @click="deleteItem(data.item.id)"
          >
            <b-icon icon="trash" />
          </b-button>
          <b-tooltip
            v-if="data.item.status !== 'cancelled'"
            :target="`cancel-btn-${data.item.id}`"
            triggers="hover focus"
            placement="top"
            variant="muted"
            boundary="viewport"
          >
            取消
          </b-tooltip>
        </template>
      </b-table>
    </b-card>

    <!-- 分頁控制 -->
    <div class="d-flex justify-content-between align-items-center mt-3">
      <b-form-group label="每頁顯示" label-cols="auto" class="mb-0">
        <b-form-select v-model="perPage" :options="[10, 20, 50, 100]" size="sm" style="width: 100px"></b-form-select>
      </b-form-group>
      <div>
        <span class="mr-3">共 {{ rows }} 條記錄</span>
        <b-pagination
          v-model="currentPage"
          :total-rows="rows"
          :per-page="perPage"
          align="center"
          limit="5"
        ></b-pagination>
      </div>
    </div>

    <DeleteModal :itemId="itemId" title="刪除資料" message="確定要刪除嗎？" @deleteItem="removeItem" />
  </b-container>
</template>

<script setup>
import { cancelReceipt, listReceipts } from '@/api/receipt';
import { getInvoice } from '@/api/receipt/invoice';
import { useBvModal } from '@/composables/bvModal';
import { showToast, useBvToast } from '@/composables/bvToast';
import { useListPage } from '@/composables/useListPage';
import { useApiStore } from '@/store/';
import { computed, onMounted, ref } from 'vue';
import { useRoute } from 'vue-router/composables';

const apiStore = useApiStore();

const route = useRoute();
const bvModal = useBvModal();
const bvToast = useBvToast();
// const currentPage = ref(1);
// const perPage = ref(10);
// const rows = ref(1);

// const sortBy = ref('referenceNumber');
// const sortDesc = ref(true);

// const status = ref();
// const filter = ref();

// const items = ref([]);
const fields = [
  { key: 'company.fileNumber', label: 'File number', thStyle: 'width: 20%' },
  { key: 'company.serviceNumber', label: 'Service number', thStyle: 'width: 20%' },
  { key: 'referenceNumber', label: '收據號碼', thStyle: 'width: 20%' },
  { key: 'departmentType', label: '部門', thStyle: 'width: 10%' },
  { key: 'invoice.referenceNumber', label: '帳單號碼', thStyle: 'width: 20%' },
  { key: 'totalAmount', label: '付款金額', thStyle: 'width: 10%' },
  { key: 'remarks', label: '備註', thStyle: 'width: 10%' },
  { key: 'detail', label: '付款詳細', thStyle: 'width: 10%' },
  { key: 'status', label: '狀態', thStyle: 'width: 10%' },
  { key: 'createdAt', label: '建立日期', thStyle: 'width: 10%' },
  { key: 'updatedAt', label: '修改日期', thStyle: 'width: 10%' },
  {
    key: 'actions',
    label: '操作',
    thStyle: 'width: 140px; min-width:200px',
    class: 'text-right',
    stickyEnd: true,
  },
];
// const itemId = ref(0);

const statusBadge = {
  '': { variant: 'secondary', label: '草稿' },
  draft: { variant: 'secondary', label: '草稿' },
  confirmed: { variant: 'info', label: '已確認' },
  paid: { variant: 'success', label: '已付款' },
  cancelled: { variant: 'danger', label: '已作廢' },
};

const selectedInvoice = ref(null);

const filterItems = computed(() => {
  let filteredItems = items.value;
  if (route.query.invoiceId) {
    filteredItems = filteredItems.filter(item => item.invoiceId === route.query.invoiceId);
  }
  if (status.value) {
    filteredItems = filteredItems.filter(item => item.status === status.value);
  }
  return filteredItems;
});

// const deleteItem = id => {
//   itemId.value = id;
//   bvModal.show('delete-modal');
// };

const onCancelReceipt = async id => {
  const result = await cancelReceipt(id);
  if (result) {
    showToast(bvToast, '取消收據成功', 'success');
    bvModal.hide('delete-modal');
    fetchReceipts();
  }
};

const fetchReceipts = async value => {
  filter.value = '';
  const result = await apiStore.handleApiCall(
    () => listReceipts(value, perPage.value, filter.value),
    '收據列表加載成功',
    '收據列表加載失敗'
  );
  rows.value = result.totalRecordCount;
  items.value = result.records;
};

const { currentPage, perPage, rows, sortBy, sortDesc, filter, items, itemId, deleteItem, removeItem } = useListPage(
  listReceipts,
  cancelReceipt,
  '刪除成功',
  '刪除失敗'
);

onMounted(async () => {
  await fetchReceipts(1);
  if (route.query.invoiceId) {
    selectedInvoice.value = await getInvoice(route.query.invoiceId);
  }
});
</script>
