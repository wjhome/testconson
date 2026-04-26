<template>
  <b-container fluid class="py-4">
    <div class="mb-4 d-flex justify-content-between align-items-center w-100">
      <h4 class="mb-0">通告</h4>
      <b-button v-if="staff.role.isAdmin" variant="primary" @click="$router.push('/notices/create')">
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
        :filter="filter"
        sort-icon-left
        striped
        empty-text="沒有找到符合條件的記錄"
      >
        <template #cell(actions)="data">
          <b-button class="mr-2" variant="dark" size="sm" @click="$router.push(`/notices/${data.item.id}/view`)">
            <b-icon class="mr-1" icon="eye" />
            <span>查看</span>
          </b-button>
          <b-button
            v-if="staff.role.isAdmin"
            class="mr-2"
            variant="warning"
            size="sm"
            @click="$router.push(`/notices/${data.item.id}/edit`)"
          >
            <b-icon class="mr-1" icon="pencil" />
            <span>修改</span>
          </b-button>
          <b-button v-if="staff.role.isAdmin" class="mr-2" variant="danger" size="sm" @click="deleteItem(data.item.id)">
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
import { deleteNotice, listNotices } from '@/api/user/notice';
import { useListPage } from '@/composables/useListPage';
import { userLogin } from '@/store';
import { storeToRefs } from 'pinia';

const { staff } = storeToRefs(userLogin());
console.log('staff', staff.value);

const fields = [
  { key: 'title', label: '標題', thStyle: 'width: 25%' },
  { key: 'content', label: '詳述', thStyle: 'width: 25%' },
  { key: 'actions', label: '操作', thStyle: 'width: 30%' },
];

const {
  currentPage,
  perPage,
  rows,
  sortBy,
  sortDesc,
  filter,
  status,
  items,
  filterItems,
  itemId,
  deleteItem,
  removeItem,
} = useListPage(listNotices, deleteNotice, '刪除成功', '刪除失敗');

sortBy.value = 'title';
</script>
