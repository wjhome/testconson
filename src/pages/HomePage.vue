<template>
  <b-container fluid class="py-4">
    <b-card class="mb-4">
      <div class="d-flex justify-content-between align-items-center w-100">
        <h4 class="mb-0">{{ `${staff?.firstName} ${staff?.lastName}` }} , 歡迎!</h4>
      </div>
    </b-card>

    <!-- <b-row>
      <b-col>
        <b-card class="bg-warning">
          <CardHeader title="訂單數量"> <h4>500張</h4></CardHeader>
        </b-card>
      </b-col>
      <b-col>
        <b-card class="bg-success">
          <CardHeader title="訂單金額">
            <h4>$232,122</h4>
          </CardHeader>
        </b-card>
      </b-col>
      <b-col>
        <b-card class="bg-info">
          <CardHeader title="客戶數量"> <h4>20個</h4></CardHeader>
        </b-card>
      </b-col>
    </b-row> -->

    <b-card class="bg-light border-0">
      <CardHeader title="內部通告"></CardHeader>
      <b-table
        :sort-by.sync="sortBy"
        :sort-desc.sync="sortDesc"
        :fields="fields"
        :items="items"
        :current-page="currentPage"
        :per-page="perPage"
        :filter="filter"
        sort-icon-left
        striped
      >
        <template #cell(createdAt)="data">
          {{ formatDate(data.item.createdAt) }}
        </template>
        <template #cell(actions)="data">
          <b-button v-if="data.item.storageUrl" class="mr-2" variant="primary" size="sm" @click="downloadNotice(data)">
            <b-icon class="mr-1" icon="download" />
            <span> 下載 </span>
          </b-button>

          <span v-else class="text-muted ml-2">無附件</span>
        </template>
      </b-table>
    </b-card>
  </b-container>
</template>

<script setup>
import { listNotices } from '@/api/user/notice';
import { useApiStore, userLogin } from '@/store/';
import { DateTime } from 'luxon';
import { storeToRefs } from 'pinia';
import { onMounted, ref } from 'vue';

const { staff } = storeToRefs(userLogin());

const apiStore = useApiStore();

const currentPage = ref(1);
const perPage = ref(5);
const rows = ref(1);

const sortBy = ref('title');
const sortDesc = ref(true);

const status = ref();
const filter = ref();

const items = ref();
const fields = [
  { key: 'createdAt', label: '日期', thStyle: 'width: 25%' },
  { key: 'title', label: '題目', thStyle: 'width: 25%' },
  { key: 'content', label: '詳述', thStyle: 'width: 20%' },
  { key: 'actions', label: '動作', thStyle: 'width: 30%' },
];

const formatDate = dateString => {
  if (!dateString) return '-';
  try {
    const date = DateTime.fromISO(dateString.replace(' ', 'T').replace(/([+-]\d{2})$/, '$1:00'), { setZone: true });
    return date.isValid ? date.toFormat('yyyy-MM-dd') : dateString;
  } catch {
    return dateString;
  }
};

const downloadNotice = async data => {
  const link = document.createElement('a');
  link.href = data.item.storageUrl;
  link.target = '_blank';
  link.download = data.item.label;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const fetchNotices = async () => {
  const result = await apiStore.handleApiCall(listNotices, '取得通告列表成功', '取得通告列表失敗');
  currentPage.value = result.page;
  perPage.value = result.limit;
  rows.value = result.totalItemCount;
  items.value = result.records;
};

onMounted(fetchNotices);
</script>
