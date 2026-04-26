<template>
  <b-container fluid class="py-4">
    <div
      class="mb-4 d-flex justify-content-between align-items-center w-100 p-2"
      style="background-color: rgba(255, 123, 0, 0.1); border-radius: 4px"
    >
      <h4 class="mb-0">報價</h4>
      <b-button variant="primary" @click="$router.push('/quotes/create')">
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

        <template #cell(createdAt)="data">
          <span>{{ new Date(data.value).toLocaleString() }}</span>
        </template>
        <template #cell(updatedAt)="data">
          <span>{{ new Date(data.value).toLocaleString() }}</span>
        </template>

        <!-- 操作列：固定右侧 + 仅图标 + tooltip -->
        <template #cell(actions)="data">
          <!-- 查看 -->
          <b-button
            :id="`view-btn-${data.item.id}`"
            class="mr-2"
            variant="dark"
            size="sm"
            @click="$router.push(`/quotes/${data.item.id}/view`)"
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
            @click="$router.push(`/quotes/${data.item.id}/edit`)"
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

          <!-- 复制报价 -->
          <b-button :id="`copy-btn-${data.item.id}`" variant="info" size="sm" @click="onCopyQuote(data.item.id)">
            <b-icon icon="files" />
          </b-button>
          <b-tooltip
            :target="`copy-btn-${data.item.id}`"
            triggers="hover focus"
            placement="top"
            variant="muted"
            boundary="viewport"
          >
            複制報價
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
  </b-container>
</template>

<script setup>
import { copyQuote, listQuotes } from '@/api/receipt/quote';
import { useListPage } from '@/composables/useListPage';
import { useApiStore } from '@/store/';
import { computed, onMounted } from 'vue';

const apiStore = useApiStore();

const fields = [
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

const { currentPage, perPage, rows, sortBy, sortDesc, filter, items, itemId, deleteItem, removeItem } = useListPage(
  listQuotes,
  // deleteCategory,
  '刪除成功',
  '刪除失敗'
);

const onCopyQuote = async id => {
  await apiStore.handleApiCall(() => copyQuote(id), '複制報價成功', '複制報價失敗');
  fetchQuotes();
};

onMounted(fetchQuotes);
</script>
