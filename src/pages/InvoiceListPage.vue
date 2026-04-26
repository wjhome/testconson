<template>
  <b-container fluid class="py-4">
    <div
      class="mb-4 d-flex justify-content-between align-items-center w-100 p-2"
      style="background-color: rgba(0, 123, 255, 0.1); border-radius: 4px"
    >
      <h4 class="mb-0">帳單</h4>
      <div>
        <b-button variant="primary" @click="$router.push('/invoices/create')">
          <b-icon class="mr-1" icon="plus" />
          <span>新增</span>
        </b-button>
      </div>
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
        <template #cell(referenceNumber)="data">
          <span>{{ data.item.referenceNumber + '-' + data.item.versionNumber }}</span>
        </template>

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

        <template #cell(createdAt)="data">
          <span>{{ new Date(data.value).toLocaleString() }}</span>
        </template>
        <template #cell(updatedAt)="data">
          <span>{{ new Date(data.value).toLocaleString() }}</span>
        </template>

        <!-- 操作列：固定右侧 + 仅图标 + Tooltip -->
        <template #cell(actions)="data">
          <!-- 查看 -->
          <b-button
            :id="`view-btn-${data.item.id}`"
            class="mr-2"
            variant="dark"
            size="sm"
            @click="$router.push(`/invoices/${data.item.id}/view`)"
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
            class="mr-2"
            variant="warning"
            size="sm"
            @click="$router.push(`/invoices/${data.item.id}/edit`)"
          >
            <b-icon icon="pencil" />
          </b-button>
          <b-tooltip
            :target="`edit-btn-${data.item.id}`"
            triggers="hover focus"
            placement="top"
            variant="muted"
            boundary="viewport"
          >
            修改
          </b-tooltip>

          <!-- 版本 -->
          <b-button :id="`version-btn-${data.item.id}`" variant="info" size="sm" @click="showVersionModal(data.item)">
            <b-icon icon="code" />
          </b-button>
          <b-tooltip
            :target="`version-btn-${data.item.id}`"
            triggers="hover focus"
            placement="top"
            variant="muted"
            boundary="viewport"
          >
            版本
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
          :limit="5"
        ></b-pagination>
      </div>
    </div>

    <VersionModal :item="invoice" @addVersion="addVersion" @versionAdded="fetchInvoices" />
  </b-container>
</template>

<script setup>
import { listInvoices } from '@/api/receipt/invoice';
import VersionModal from '@/components/modals/VersionModal.vue';
import { useBvModal } from '@/composables/bvModal';
import { useListPage } from '@/composables/useListPage';
import { useApiStore } from '@/store/';
import { computed, onMounted, ref } from 'vue';

const apiStore = useApiStore();

const bvModal = useBvModal();
// const currentPage = ref(1);
// const perPage = ref(10);
// const rows = ref(1);

// const sortBy = ref('referenceNumber');
// const sortDesc = ref(true);

// const status = ref();
// const filter = ref();

// const items = ref();
const fields = [
  // { key: 'checkbox', label: '選擇', thStyle: 'width: 5%' },
  { key: 'referenceNumber', label: '單號', thStyle: 'width: 20%' },
  { key: 'company.fileNumber', label: '檔案編號', thStyle: 'width: 10%' },
  { key: 'company.serviceNumber', label: '服務編號', thStyle: 'width: 10%' },
  { key: 'companyId', label: '公司', thStyle: 'width: 20%' },
  { key: 'totalAmount', label: '總計', thStyle: 'width: 10%' },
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
  cancelled: { variant: 'danger', label: '作廢' },
  confirmed: { variant: 'success', label: '待付款' },
  partial_paid: { variant: 'warning', label: '已付第一期' },
  paid: { variant: 'primary', label: '已完成付款' },
};

const invoice = ref();

const showVersionModal = item => {
  invoice.value = JSON.parse(JSON.stringify(item));
  bvModal.show('version-modal');
};

const addVersion = async item => {};

const filterItems = computed(() => {
  if (status.value) {
    return items.value.filter(item => item.status === status.value);
  } else return items.value;
});

const fetchInvoices = async value => {
  filter.value = '';
  const result = await apiStore.handleApiCall(
    () => listInvoices(value, perPage.value, filter.value),
    '帳單列表加載成功',
    '帳單列表加載失敗'
  );
  rows.value = result.totalRecordCount;
  items.value = result.records;
};

const { currentPage, perPage, rows, sortBy, sortDesc, filter, items, itemId, deleteItem, removeItem } = useListPage(
  listInvoices,
  // deleteCategory,
  '刪除成功',
  '刪除失敗'
);

onMounted(fetchInvoices);
</script>
