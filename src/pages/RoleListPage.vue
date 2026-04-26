<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">角色</h4>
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
        :filter="filter"
        sort-icon-left
        striped
        empty-text="沒有找到符合條件的記錄"
      >
        <template #cell(actions)="data">
          <b-button class="mr-2" variant="dark" size="sm" @click="$router.push(`/roles/${data.item.id}/view`)">
            <b-icon class="mr-1" icon="eye" />
            <span>查看</span>
          </b-button>
          <b-button class="mr-2" variant="warning" size="sm" @click="$router.push(`/roles/${data.item.id}/edit`)">
            <b-icon class="mr-1" icon="pencil" />
            <span>修改</span>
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
  </b-container>
</template>

<script setup>
import { deleteRole, listRoles } from '@/api/user/role';
import { useApiStore } from '@/store/';
import { onMounted, ref } from 'vue';

const apiStore = useApiStore();

const currentPage = ref(1);
const perPage = ref(5);
const rows = ref(1);

const sortBy = ref('name');
const sortDesc = ref(true);

const filter = ref();

const fields = [
  { key: 'name', label: '名稱', thStyle: 'width: 20%' },
  { key: 'actions', label: '操作', thStyle: 'width: 20%' },
];

const items = ref();

const removeRole = async id => {
  await apiStore.handleApiCall(() => deleteRole(id), '刪除角色成功', '刪除角色失敗');
  const index = items.value.findIndex(item => item.id === id);
  if (index !== -1) {
    items.value.splice(index, 1);
  }
};

const fetchRoles = async () => {
  const result = await apiStore.handleApiCall(listRoles, '取得角色列表成功', '取得角色列表失敗');
  currentPage.value = result.page;
  perPage.value = result.limit;
  rows.value = result.totalItemCount;
  items.value = result.records;
};

onMounted(fetchRoles);
</script>
