<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">聯絡</h4>
      <b-button variant="primary" @click="$router.push('/contacts/create')">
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
        :filter="filter"
        sort-icon-left
        striped
        empty-text="沒有找到符合條件的記錄"
      >
        <template #cell(actions)="data">
          <b-button class="mr-2" variant="dark" size="sm" @click="$router.push(`/contacts/${data.item.id}/view`)">
            <b-icon class="mr-1" icon="eye" />
            <span>查看</span>
          </b-button>
          <b-button class="mr-2" variant="warning" size="sm" @click="$router.push(`/contacts/${data.item.id}/edit`)">
            <b-icon class="mr-1" icon="pencil" />
            <span>修改</span>
          </b-button>
          <b-button class="mr-2" variant="danger" size="sm" @click="deleteItem(data.item.id)">
            <b-icon class="mr-1" icon="trash" />
            <span>刪除</span>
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
import { deleteContact, listContacts } from '@/api/contact';
import { useListPage } from '@/composables/useListPage';

const fields = [
  { key: 'nameZh', label: '中文名稱', thStyle: 'width: 10%' },
  { key: 'nameEn', label: '英文名稱', thStyle: 'width: 15%' },
  { key: 'phoneNumber', label: '電話', thStyle: 'width: 10%' },
  { key: 'emailAddress', label: '電郵', thStyle: 'width: 10%' },
  { key: 'actions', label: '操作', thStyle: 'width: 30%' },
];

const { currentPage, perPage, rows, sortBy, sortDesc, filter, items, itemId, deleteItem, removeItem } = useListPage(
  listContacts,
  deleteContact,
  '刪除成功',
  '刪除失敗'
);

sortBy.value = 'name';
</script>
