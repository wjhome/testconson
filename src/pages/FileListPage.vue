<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">檔案</h4>
      <b-button variant="primary" @click="$router.push('/files/create')">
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
        <!-- <b-col cols="12" md="6">
          <b-form-group label="分頁">
            <b-pagination v-model="currentPage" :total-rows="rows" :per-page="perPage" aria-controls="my-table">
            </b-pagination>
          </b-form-group>
        </b-col> -->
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
        :per-page="perPage"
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
        <template #cell(actions)="data">
          <b-button class="mr-2" variant="primary" size="sm" @click="downloadFile(data)">
            <b-icon class="mr-1" icon="download" />
            <span> 下載 </span>
          </b-button>
          <b-button class="mr-2" variant="danger" size="sm" @click="deleteItem(data.item.id)">
            <b-icon class="mr-1" icon="trash" />
            <span>取消</span>
          </b-button>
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
    <DeleteModal :itemId="itemId" title="刪除資料" message="確定要刪除嗎？" @deleteItem="removeItem" />
  </b-container>
</template>

<script setup>
import { deleteFile, listFiles } from '@/api/file';
import { useListPage } from '@/composables/useListPage';
import { useApiStore } from '@/store/';
import { format } from 'prettier';
import { computed, onMounted, ref } from 'vue';

const apiStore = useApiStore();

// const currentPage = ref(1);
// const perPage = ref(5);
// const rows = ref(1);

// const sortBy = ref('referenceNumber');
// const sortDesc = ref(true);

// const status = ref();
// const filter = ref();

// const items = ref();
const fields = [
  { key: 'issueDate', label: '日期', thStyle: 'width: 25%', formatter: value => new Date(value).toLocaleDateString() },
  { key: 'label', label: '名稱', thStyle: 'width: 25%' },
  { key: 'description', label: '描述', thStyle: 'width: 10%' },
  { key: 'actions', label: '操作', thStyle: 'width: 30%' },
];

const statusBadge = {
  draft: { variant: 'secondary', label: '草稿' },
  posted: { variant: 'info', label: '已發送' },
  confirmed: { variant: 'success', label: '已接受' },
  cancelled: { variant: 'danger', label: '已作廢' },
};

const filterItems = computed(() => {
  if (status.value) {
    return items.value.filter(item => item.status === status.value);
  } else return items.value;
});

const downloadFile = async data => {
  const link = document.createElement('a');
  link.href = data.item.storageUrl;
  link.target = '_blank';
  link.download = data.item.label;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const removeFile = async id => {
  await apiStore.handleApiCall(() => deleteFile(id), '取消檔案成功', '取消檔案失敗');
  const index = items.value.findIndex(item => item.id === id);
  if (index !== -1) {
    items.value.splice(index, 1);
  }
};

const fetchFiles = async () => {
  const result = await apiStore.handleApiCall(listFiles, '取得檔案列表成功', '取得檔案列表失敗');
  currentPage.value = result.page;
  perPage.value = result.limit;
  rows.value = result.totalItemCount;
  items.value = result.records;
};

const { currentPage, perPage, rows, sortBy, sortDesc, filter, items, itemId, deleteItem, removeItem } = useListPage(
  listFiles,
  deleteFile,
  '刪除成功',
  '刪除失敗'
);

onMounted(fetchFiles);
</script>
