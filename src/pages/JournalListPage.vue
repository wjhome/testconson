<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">交易按金</h4>
      <b-button variant="primary" @click="$router.push('/journals/create')">
        <b-icon class="mr-1" icon="plus" />
        <span>新增</span>
      </b-button>
    </div>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="搜尋"></CardHeader>
      <b-form-group label="關鍵字">
        <b-form-input v-model="filter" />
      </b-form-group>
    </b-card>

    <b-card class="mb-4 bg-light border-0">
      <CardHeader title="列表"></CardHeader>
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
        <template #cell(actions)="data">
          <b-button class="mr-2" variant="dark" size="sm" @click="$router.push(`/journals/${data.item.id}/view`)">
            <b-icon class="mr-1" icon="eye" />
            <span>查看</span>
          </b-button>
          <b-button class="mr-2" variant="warning" size="sm" @click="$router.push(`/journals/${data.item.id}/edit`)">
            <b-icon class="mr-1" icon="pencil" />
            <span>修改</span>
          </b-button>
          <b-button class="mr-2" variant="danger" size="sm" @click="removeJournal(data.item.id)">
            <b-icon class="mr-1" icon="trash" />
            <span>刪除</span>
          </b-button>
        </template>
      </b-table>
    </b-card>
  </b-container>
</template>

<script setup>
import { deleteJournal, listJournals } from '@/api/journal';
import { useApiStore } from '@/store/';
import { onMounted, ref } from 'vue';

const apiStore = useApiStore();

const currentPage = ref(1);
const perPage = ref(5);
const rows = ref(1);

const sortBy = ref('companyId');
const sortDesc = ref(true);

const filter = ref();

const fields = [
  { key: 'company.nameZh', label: '公司名稱', thStyle: 'width: 10%' },
  { key: 'contact.nameZh', label: '聯絡人', thStyle: 'width: 15%' },
  { key: 'deposit', label: '存款', thStyle: 'width: 15%' },
  { key: 'expense', label: '支出', thStyle: 'width: 15%' },
  { key: 'balance', label: '餘額', thStyle: 'width: 15%' },
  { key: 'actions', label: '操作', thStyle: 'width: 30%' },
];

const items = ref();

const removeJournal = async id => {
  await apiStore.handleApiCall(() => deleteJournal(id), '刪除交易按金成功', '刪除交易按金失敗');
  const index = items.value.findIndex(item => item.id === id);
  if (index !== -1) {
    items.value.splice(index, 1);
  }
};

const fetchJournals = async () => {
  const result = await apiStore.handleApiCall(listJournals, '取得交易按金列表成功', '取得交易按金列表失敗');
  currentPage.value = result.page;
  perPage.value = result.limit;
  rows.value = result.totalItemCount;
  items.value = result.records;
};

onMounted(fetchJournals);
</script>
